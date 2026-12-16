/* global SPEEDTIERS_DATA */
(function ($) {
	'use strict';

	var NATURE_SPE_MULT = {
		Timid: 1.1,
		Jolly: 1.1,
		Hasty: 1.1,
		Naive: 1.1,
		Brave: 0.9,
		Relaxed: 0.9,
		Quiet: 0.9,
		Sassy: 0.9
	};

	var TIER_ORDER = [
		'High', 'Mid-High', 'Middle', 'Low', 'Funny', 'PD',
		'Restricted', 'Unbanned',
		'King', 'Queen', 'Bishop', 'Knight', 'Rook', 'Pawn',
		'Reg C', 'Reg C LC', 'Reg B', 'Reg B LC', 'Reg A', 'Reg A NFE', 'Reg A LC',
		'DM OU', 'DM NFE', 'CC OU', 'Petmod'
	];

	var POKEMON_TYPES = [
		'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
		'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
		'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
	];

	var currentMod = 'toho';
	var dexSortKey = 'base';
	var dexSortDir = -1; // -1 desc, 1 asc

	function esc(str) {
		return String(str == null ? '' : str)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	function calcSpeedStat(base, iv, ev, level, natureMult) {
		var inner = Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + 5;
		return Math.floor(inner * natureMult);
	}

	function applyStageAndMult(stat, stage, mult) {
		var s = stat;
		if (stage > 0) {
			s = Math.floor(s * (2 + stage) / 2);
		} else if (stage < 0) {
			s = Math.floor(s * 2 / (2 - stage));
		}
		if (mult && mult !== 1) {
			s = Math.floor(s * mult);
		}
		return s;
	}

	function getSelectedLevel() {
		return Number($('input:radio[name="stLevel"]:checked').val()) || 100;
	}

	function getSelectedView() {
		return $('input:radio[name="stView"]:checked').val() || 'ladder';
	}

	function getCompareSpeed(level) {
		var rawStr = $.trim($('#stCmpRaw').val());
		if (rawStr !== '') {
			var rawVal = Number(rawStr);
			if (!isNaN(rawVal) && rawVal > 0) return Math.floor(rawVal);
		}
		var baseStr = $.trim($('#stCmpBase').val());
		if (baseStr === '') return null;
		var base = Number(baseStr);
		if (isNaN(base) || base <= 0) return null;
		var ev = Math.max(0, Math.min(252, Number($('#stCmpEV').val()) || 0));
		var iv = Math.max(0, Math.min(31, $('#stCmpIV').val() === '' ? 31 : Number($('#stCmpIV').val())));
		var natureMult = Number($('#stCmpNature').val()) || 1.0;
		var stage = Number($('#stCmpStage').val()) || 0;
		var mult = Number($('#stCmpMult').val()) || 1.0;
		var rawStat = calcSpeedStat(base, iv, ev, level, natureMult);
		return applyStageAndMult(rawStat, stage, mult);
	}

	function getTierRank(tier) {
		var idx = TIER_ORDER.indexOf(tier);
		return idx === -1 ? 999 : idx;
	}

	function renderTypes(types) {
		if (!types || !types.length) return '';
		var out = '<span class="st-types">';
		for (var i = 0; i < types.length; i++) {
			out += '<span class="st-type-pill st-type-' + esc(types[i]) + '">' + esc(types[i]) + '</span>';
		}
		out += '</span>';
		return out;
	}

	function renderTierBadge(sp) {
		var cls = 'st-tier-badge' + (sp.isRestricted ? ' st-tier-restricted' : '');
		return '<span class="' + cls + '">' + esc(sp.tier || 'Mod') + '</span>';
	}

	function renderModBanner(modData) {
		var meta = modData.meta;
		var speciesCount = modData.species.length;
		var sampleTotal = 0;
		for (var i = 0; i < speciesCount; i++) {
			sampleTotal += modData.species[i].sampleCount || 0;
		}
		var tags = [
			meta.defaultGameType + ' Lv.' + meta.defaultLevel,
			speciesCount + ' Pok\u00e9mon',
			sampleTotal + ' Sample Sets'
		];
		if (meta.allowsMega) tags.push('Megas');
		if (meta.allowsZ) tags.push('Z-Moves');
		if (meta.allowsTera) tags.push('Tera');
		if (meta.hasMeteorShower) tags.push('Meteor Shower');

		var html = '<strong>' + esc(meta.name) + '</strong>';
		for (var t = 0; t < tags.length; t++) {
			html += ' <span class="mod-pill">' + esc(tags[t]) + '</span>';
		}
		html += ' <span class="mod-desc">' + esc(meta.description) + '</span>';
		html += ' <a class="mod-speed-link" href="./index.html?mod=' + encodeURIComponent(currentMod) + '">Open in Calculator &rarr;</a>';
		$('#stModBanner').html(html);
	}

	function populateModControls(modData) {
		var level = modData.meta.defaultLevel === 50 ? 50 : 100;
		$('#stLvl' + level).prop('checked', true);

		// Populate Quick-Fill Pokemon dropdown
		var sortedByName = modData.species.slice().sort(function (a, b) {
			return a.name.localeCompare(b.name);
		});
		var cmpOpts = '<option value="">(Manual / Custom)</option>';
		for (var i = 0; i < sortedByName.length; i++) {
			var sp = sortedByName[i];
			cmpOpts += '<option value="' + esc(sp.name) + '" data-base="' + sp.baseStats.spe + '">' +
				esc(sp.name) + ' (Base ' + sp.baseStats.spe + ')</option>';
		}
		$('#stCmpSpecies').html(cmpOpts);
		$('#stCmpBase').val('');
		$('#stCmpRaw').val('');

		// Populate Type filter
		var typeOpts = '<option value="">All Types</option>';
		for (var j = 0; j < POKEMON_TYPES.length; j++) {
			typeOpts += '<option value="' + POKEMON_TYPES[j] + '">' + POKEMON_TYPES[j] + '</option>';
		}
		$('#stFilterType').html(typeOpts);

		// Populate Tier / VR filter
		var tierMap = {};
		for (var k = 0; k < modData.species.length; k++) {
			var t = modData.species[k].tier || '';
			if (t) tierMap[t] = true;
		}
		var tiers = Object.keys(tierMap).sort(function (a, b) {
			var ra = getTierRank(a);
			var rb = getTierRank(b);
			if (ra !== rb) return ra - rb;
			return a.localeCompare(b);
		});
		var tierOpts = '<option value="">All Tiers / VR</option>';
		for (var m = 0; m < tiers.length; m++) {
			tierOpts += '<option value="' + esc(tiers[m]) + '">' + esc(tiers[m]) + '</option>';
		}
		$('#stFilterTier').html(tierOpts);
	}

	function getFilteredSpecies(modData) {
		var query = $.trim($('#stSearch').val()).toLowerCase();
		var filterType = $('#stFilterType').val();
		var filterTier = $('#stFilterTier').val();
		var onlySamples = $('#stOnlySamples').prop('checked');
		var onlySpeedAbil = $('#stOnlySpeedAbil').prop('checked');
		var onlyPriority = $('#stOnlyPriority').prop('checked');
		var onlyMega = $('#stOnlyMega').prop('checked');

		return modData.species.filter(function (sp) {
			if (filterType && (!sp.types || sp.types.indexOf(filterType) === -1)) return false;
			if (filterTier && sp.tier !== filterTier) return false;
			if (onlySamples && !(sp.sampleCount > 0)) return false;
			if (onlySpeedAbil && !(sp.speedAbilities && sp.speedAbilities.length > 0)) return false;
			if (onlyPriority && !(sp.priorityMoves && sp.priorityMoves.length > 0)) return false;
			if (onlyMega && !sp.isMega) return false;
			if (query) {
				var hay = [sp.name, sp.tier || '', (sp.abilities || []).join(' ')];
				for (var p = 0; p < (sp.priorityMoves || []).length; p++) {
					hay.push(sp.priorityMoves[p].name);
				}
				for (var s = 0; s < (sp.sampleSets || []).length; s++) {
					hay.push(sp.sampleSets[s].setName);
					if (sp.sampleSets[s].item) hay.push(sp.sampleSets[s].item);
					if (sp.sampleSets[s].ability) hay.push(sp.sampleSets[s].ability);
				}
				if (hay.join(' ').toLowerCase().indexOf(query) === -1) return false;
			}
			return true;
		});
	}

	function getSpeedBracket(speed, kind) {
		if (kind === 'plus2') return '+2 / Weather';
		if (kind === 'plus1') return '+1 / Scarf';
		if (kind === 'sampleScarf') return 'Sample Scarf';
		if (kind === 'sample') return 'Sample Set';
		if (speed >= 350) return '350+';
		if (speed >= 300) return '300-349';
		if (speed >= 250) return '250-299';
		if (speed >= 200) return '200-249';
		if (speed >= 150) return '150-199';
		return 'Under 150';
	}

	function buildCalcHref(modId, speciesName, setName) {
		var href = './index.html?mod=' + encodeURIComponent(modId) + '&p1=' + encodeURIComponent(speciesName);
		if (setName) {
			href += '&set1=' + encodeURIComponent(setName);
		}
		return href;
	}

	function compareInfo(cmpSpe, rowSpe) {
		if (cmpSpe === null) return {rowClass: '', html: '-'};
		var diff = cmpSpe - rowSpe;
		if (diff > 0) {
			return {
				rowClass: 'st-row-outspeed',
				status: 'outspeed',
				html: '<span class="st-delta-pos">+' + diff + ' (Faster)</span>'
			};
		}
		if (diff === 0) {
			return {
				rowClass: 'st-row-tie',
				status: 'tie',
				html: '<span class="st-delta-tie">TIE</span>'
			};
		}
		return {
			rowClass: 'st-row-outsped',
			status: 'outsped',
			html: '<span class="st-delta-neg">' + diff + ' (Slower)</span>'
		};
	}

	function updateCompareSummary(cmpSpe, counts) {
		var $sum = $('#stCompareSummary');
		if (cmpSpe === null) {
			$sum.html('<span class="st-speed-readout" id="stYourSpeed">Compare Off</span>');
			return;
		}
		var html = '<span class="st-speed-readout" id="stYourSpeed">Your Spe: ' + cmpSpe + '</span>';
		html += '<span class="st-count-pill st-count-outspeed">Outspeeds ' + counts.outspeed + '</span>';
		html += '<span class="st-count-pill st-count-tie">Ties ' + counts.tie + '</span>';
		html += '<span class="st-count-pill st-count-outsped">Outsped by ' + counts.outsped + '</span>';
		$sum.html(html);
	}

	function renderExtras(sp) {
		var pills = [];
		var speedAbils = sp.speedAbilities || [];
		for (var a = 0; a < speedAbils.length; a++) {
			pills.push('<span class="st-mini-pill" title="Speed-modifying ability">' + esc(speedAbils[a]) + '</span>');
		}
		var prios = sp.priorityMoves || [];
		var limit = Math.min(prios.length, 3);
		for (var p = 0; p < limit; p++) {
			var pr = prios[p];
			var pTxt = pr.priority > 0 ? '+' + pr.priority : '' + pr.priority;
			pills.push('<span class="st-mini-pill" title="Priority ' + pTxt + ' (' + esc(pr.type) + ')">' + esc(pr.name) + ' (' + pTxt + ')</span>');
		}
		if (prios.length > 3) {
			var restNames = prios.slice(3).map(function (m) { return m.name; }).join(', ');
			pills.push('<span class="st-mini-pill" title="' + esc(restNames) + '">+' + (prios.length - 3) + ' more</span>');
		}
		if (!pills.length) return '<span style="opacity:0.5;">-</span>';
		return '<div class="st-pill-list">' + pills.join('') + '</div>';
	}

	function renderLadder(filteredSpecies, level, cmpSpe) {
		$('#stBenchmarksRow').show();
		var enabled = {};
		$('.st-bench:checked').each(function () {
			enabled[$(this).val()] = true;
		});

		var rows = [];
		for (var i = 0; i < filteredSpecies.length; i++) {
			var sp = filteredSpecies[i];
			var base = sp.baseStats.spe;
			var maxNeutral = calcSpeedStat(base, 31, 252, level, 1.0);
			var maxPlus = calcSpeedStat(base, 31, 252, level, 1.1);
			var zeroEV = calcSpeedStat(base, 31, 0, level, 1.0);
			var minSpe = calcSpeedStat(base, 0, 0, level, 0.9);
			var plus1 = applyStageAndMult(maxPlus, 1, 1.0);
			var plus2 = applyStageAndMult(maxPlus, 2, 1.0);

			if (enabled.plus2) {
				rows.push({
					sp: sp,
					speed: plus2,
					kind: 'plus2',
					label: '+2 / Weather (252+ Spe)',
					setName: null
				});
			}
			if (enabled.plus1) {
				rows.push({
					sp: sp,
					speed: plus1,
					kind: 'plus1',
					label: '+1 / Scarf (252+ Spe)',
					setName: null
				});
			}
			if (enabled.sample && sp.sampleSets && sp.sampleSets.length) {
				var seenSpread = {};
				for (var s = 0; s < sp.sampleSets.length; s++) {
					var ss = sp.sampleSets[s];
					var nMult = NATURE_SPE_MULT[ss.nature] || 1.0;
					var rawSpe = calcSpeedStat(base, ss.speIV, ss.speEV, level, nMult);
					var isScarf = ss.item === 'Choice Scarf';
					var effSpe = isScarf ? applyStageAndMult(rawSpe, 0, 1.5) : rawSpe;
					var sign = nMult > 1 ? '+' : (nMult < 1 ? '-' : '');
					var spreadDesc = ss.speEV + sign + ' Spe' + (ss.nature ? ' (' + ss.nature + ')' : '') +
						(isScarf ? ' [Scarf: raw ' + rawSpe + ']' : '') +
						(ss.ability ? ' [' + ss.ability + ']' : '');
					var dedupKey = ss.setName + '|' + effSpe;
					if (seenSpread[dedupKey]) continue;
					seenSpread[dedupKey] = true;
					rows.push({
						sp: sp,
						speed: effSpe,
						kind: isScarf ? 'sampleScarf' : 'sample',
						label: ss.setName + ': ' + spreadDesc,
						setName: ss.setName
					});
				}
			}
			if (enabled.maxPlus) {
				rows.push({
					sp: sp,
					speed: maxPlus,
					kind: 'maxPlus',
					label: 'Max+ (252 EV, +Spe)',
					setName: null
				});
			}
			if (enabled.maxNeutral) {
				rows.push({
					sp: sp,
					speed: maxNeutral,
					kind: 'maxNeutral',
					label: 'Max Neutral (252 EV)',
					setName: null
				});
			}
			if (enabled.zeroEV) {
				rows.push({
					sp: sp,
					speed: zeroEV,
					kind: 'zeroEV',
					label: 'Uninvested (0 EV)',
					setName: null
				});
			}
			if (enabled.minSpe) {
				rows.push({
					sp: sp,
					speed: minSpe,
					kind: 'minSpe',
					label: 'Min (0 EV, 0 IV, -Spe)',
					setName: null
				});
			}
		}

		rows.sort(function (a, b) {
			if (b.speed !== a.speed) return b.speed - a.speed;
			if (b.sp.baseStats.spe !== a.sp.baseStats.spe) return b.sp.baseStats.spe - a.sp.baseStats.spe;
			return a.sp.name.localeCompare(b.sp.name);
		});

		var headHtml = '<tr>' +
			'<th>#</th>' +
			'<th>Speed</th>' +
			'<th>Bracket</th>' +
			'<th>Pok&eacute;mon</th>' +
			'<th>Spread / Benchmark</th>' +
			'<th>Base</th>' +
			'<th>Types</th>' +
			'<th>Tier / VR</th>' +
			'<th>Speed Abilities &amp; Priority</th>' +
			(cmpSpe !== null ? '<th>Compare</th>' : '') +
			'<th>Calc</th>' +
			'</tr>';
		$('#stTableHead').html(headHtml);

		var counts = {outspeed: 0, tie: 0, outsped: 0};
		if (!rows.length) {
			updateCompareSummary(cmpSpe, counts);
			$('#stRowCount').text('0 ladder rows shown (' + filteredSpecies.length + ' Pok\u00e9mon match filters)');
			$('#stTableBody').html('<tr><td colspan="' + (cmpSpe !== null ? 11 : 10) + '" class="st-empty">No benchmarks or Pok&eacute;mon match the selected filters.</td></tr>');
			return;
		}

		var bodyChunks = [];
		for (var r = 0; r < rows.length; r++) {
			var row = rows[r];
			var spInfo = row.sp;
			var cmp = compareInfo(cmpSpe, row.speed);
			if (cmp.status) counts[cmp.status]++;
			var href = buildCalcHref(currentMod, spInfo.name, row.setName);
			var megaBadge = spInfo.isMega ? '<span class="st-mega-badge">Mega</span>' : '';
			bodyChunks.push(
				'<tr class="' + cmp.rowClass + '">' +
				'<td>' + (r + 1) + '</td>' +
				'<td class="st-speed-num">' + row.speed + '</td>' +
				'<td><span class="st-bracket-badge">' + esc(getSpeedBracket(row.speed, row.kind)) + '</span></td>' +
				'<td><a class="st-mon-link" href="' + esc(href) + '">' + esc(spInfo.name) + '</a>' + megaBadge + '</td>' +
				'<td>' + esc(row.label) + '</td>' +
				'<td>' + spInfo.baseStats.spe + '</td>' +
				'<td>' + renderTypes(spInfo.types) + '</td>' +
				'<td>' + renderTierBadge(spInfo) + '</td>' +
				'<td>' + renderExtras(spInfo) + '</td>' +
				(cmpSpe !== null ? '<td>' + cmp.html + '</td>' : '') +
				'<td><a class="st-calc-btn" href="' + esc(href) + '">Calc</a></td>' +
				'</tr>'
			);
		}
		updateCompareSummary(cmpSpe, counts);
		$('#stRowCount').text(rows.length + ' ladder rows across ' + filteredSpecies.length + ' Pok\u00e9mon (Lv. ' + level + ')');
		$('#stTableBody').html(bodyChunks.join(''));
	}

	function renderDexTable(filteredSpecies, level, cmpSpe) {
		$('#stBenchmarksRow').hide();
		var enriched = [];
		for (var i = 0; i < filteredSpecies.length; i++) {
			var sp = filteredSpecies[i];
			var base = sp.baseStats.spe;
			var maxPlus = calcSpeedStat(base, 31, 252, level, 1.1);
			enriched.push({
				sp: sp,
				base: base,
				minSpe: calcSpeedStat(base, 0, 0, level, 0.9),
				zeroEV: calcSpeedStat(base, 31, 0, level, 1.0),
				maxNeutral: calcSpeedStat(base, 31, 252, level, 1.0),
				maxPlus: maxPlus,
				plus1: applyStageAndMult(maxPlus, 1, 1.0),
				plus2: applyStageAndMult(maxPlus, 2, 1.0)
			});
		}

		enriched.sort(function (a, b) {
			var cmp = 0;
			if (dexSortKey === 'name') {
				cmp = a.sp.name.localeCompare(b.sp.name);
			} else if (dexSortKey === 'tier') {
				cmp = getTierRank(a.sp.tier) - getTierRank(b.sp.tier);
				if (cmp === 0) cmp = a.sp.baseStats.spe - b.sp.baseStats.spe;
			} else if (dexSortKey === 'samples') {
				cmp = (a.sp.sampleCount || 0) - (b.sp.sampleCount || 0);
			} else {
				cmp = (a[dexSortKey] || 0) - (b[dexSortKey] || 0);
			}
			if (cmp === 0) cmp = b.base - a.base || a.sp.name.localeCompare(b.sp.name);
			return dexSortKey === 'name' ? cmp * dexSortDir : cmp * dexSortDir;
		});

		function thSort(key, label) {
			var arrow = dexSortKey === key ? (dexSortDir === -1 ? ' &#9660;' : ' &#9650;') : '';
			return '<th class="st-sortable" data-sort="' + key + '">' + label + arrow + '</th>';
		}

		var headHtml = '<tr>' +
			'<th>#</th>' +
			thSort('name', 'Pok&eacute;mon') +
			thSort('base', 'Base') +
			thSort('minSpe', 'Min') +
			thSort('zeroEV', '0 EV') +
			thSort('maxNeutral', '252 EV') +
			thSort('maxPlus', '252+ EV') +
			thSort('plus1', '+1 / Scarf') +
			thSort('plus2', '+2 / Weather') +
			'<th>Types</th>' +
			thSort('tier', 'Tier / VR') +
			'<th>Speed Abilities &amp; Priority</th>' +
			thSort('samples', 'Samples') +
			(cmpSpe !== null ? '<th>vs Max+</th>' : '') +
			'<th>Calc</th>' +
			'</tr>';
		$('#stTableHead').html(headHtml);

		var counts = {outspeed: 0, tie: 0, outsped: 0};
		if (!enriched.length) {
			updateCompareSummary(cmpSpe, counts);
			$('#stRowCount').text('0 Pok\u00e9mon match filters');
			$('#stTableBody').html('<tr><td colspan="' + (cmpSpe !== null ? 15 : 14) + '" class="st-empty">No Pok&eacute;mon match the selected filters.</td></tr>');
			return;
		}

		var bodyChunks = [];
		for (var r = 0; r < enriched.length; r++) {
			var item = enriched[r];
			var spInfo = item.sp;
			var cmp = compareInfo(cmpSpe, item.maxPlus);
			if (cmp.status) counts[cmp.status]++;
			var firstSetName = spInfo.sampleSets && spInfo.sampleSets.length ? spInfo.sampleSets[0].setName : null;
			var href = buildCalcHref(currentMod, spInfo.name, firstSetName);
			var megaBadge = spInfo.isMega ? '<span class="st-mega-badge">Mega</span>' : '';
			bodyChunks.push(
				'<tr class="' + cmp.rowClass + '">' +
				'<td>' + (r + 1) + '</td>' +
				'<td><a class="st-mon-link" href="' + esc(href) + '">' + esc(spInfo.name) + '</a>' + megaBadge + '</td>' +
				'<td class="st-speed-num">' + item.base + '</td>' +
				'<td>' + item.minSpe + '</td>' +
				'<td>' + item.zeroEV + '</td>' +
				'<td>' + item.maxNeutral + '</td>' +
				'<td class="st-speed-num">' + item.maxPlus + '</td>' +
				'<td>' + item.plus1 + '</td>' +
				'<td>' + item.plus2 + '</td>' +
				'<td>' + renderTypes(spInfo.types) + '</td>' +
				'<td>' + renderTierBadge(spInfo) + '</td>' +
				'<td>' + renderExtras(spInfo) + '</td>' +
				'<td>' + (spInfo.sampleCount || 0) + '</td>' +
				(cmpSpe !== null ? '<td>' + cmp.html + '</td>' : '') +
				'<td><a class="st-calc-btn" href="' + esc(href) + '">Calc</a></td>' +
				'</tr>'
			);
		}
		updateCompareSummary(cmpSpe, counts);
		$('#stRowCount').text(enriched.length + ' Pok\u00e9mon shown (Lv. ' + level + ', click headers to sort)');
		$('#stTableBody').html(bodyChunks.join(''));
	}

	function renderCurrentView() {
		if (typeof SPEEDTIERS_DATA === 'undefined' || !SPEEDTIERS_DATA[currentMod]) return;
		var modData = SPEEDTIERS_DATA[currentMod];
		var filtered = getFilteredSpecies(modData);
		var level = getSelectedLevel();
		var cmpSpe = getCompareSpeed(level);
		var view = getSelectedView();
		if (view === 'dex') {
			renderDexTable(filtered, level, cmpSpe);
		} else {
			renderLadder(filtered, level, cmpSpe);
		}
	}

	function switchMod(modId, skipHistory) {
		if (typeof SPEEDTIERS_DATA === 'undefined' || !SPEEDTIERS_DATA[modId]) {
			modId = 'toho';
		}
		currentMod = modId;
		$('#mod-' + modId).prop('checked', true);

		if (!skipHistory && window.history && window.history.replaceState) {
			var params = new URLSearchParams(window.location.search);
			if (modId === 'toho') {
				params.delete('mod');
			} else {
				params.set('mod', modId);
			}
			var qs = '' + params;
			window.history.replaceState({}, document.title, window.location.pathname + (qs.length ? '?' + qs : ''));
		}

		var modData = SPEEDTIERS_DATA[modId];
		renderModBanner(modData);
		populateModControls(modData);
		renderCurrentView();
	}

	$(document).ready(function () {
		var params = new URLSearchParams(window.location.search);
		var reqMod = params.get('mod');
		var initialMod = (typeof SPEEDTIERS_DATA !== 'undefined' && reqMod && SPEEDTIERS_DATA[reqMod]) ? reqMod : 'toho';
		switchMod(initialMod, true);

		$('.gen').change(function () {
			switchMod($(this).val(), false);
		});

		$('.mode').change(function () {
			var mode = $(this).attr('id');
			var outParams = new URLSearchParams();
			if (currentMod !== 'toho') outParams.set('mod', currentMod);
			if (mode === 'one-vs-one') {
				var qs = '' + outParams;
				window.location.replace('index.html' + (qs.length ? '?' + qs : ''));
			} else if (mode === 'one-vs-all' || mode === 'all-vs-one') {
				outParams.set('mode', mode);
				window.location.replace('honkalculate.html?' + outParams);
			}
		});

		$('#stCmpSpecies').change(function () {
			var selected = $(this).find('option:selected');
			var base = selected.attr('data-base');
			$('#stCmpRaw').val('');
			if (base) {
				$('#stCmpBase').val(base);
			} else if ($(this).val() === '') {
				$('#stCmpBase').val('');
			}
			renderCurrentView();
		});

		$('#stCmpBase, #stCmpEV, #stCmpIV, #stCmpNature, #stCmpStage, #stCmpMult, #stCmpRaw').on('input change', function () {
			if (this.id === 'stCmpBase') {
				$('#stCmpRaw').val('');
			}
			renderCurrentView();
		});

		$('#stCmpClear').click(function () {
			$('#stCmpSpecies').val('');
			$('#stCmpBase').val('');
			$('#stCmpEV').val('252');
			$('#stCmpIV').val('31');
			$('#stCmpNature').val('1.1');
			$('#stCmpStage').val('0');
			$('#stCmpMult').val('1');
			$('#stCmpRaw').val('');
			renderCurrentView();
		});

		$('input[name="stLevel"], input[name="stView"], .st-bench, #stFilterType, #stFilterTier, #stOnlySamples, #stOnlySpeedAbil, #stOnlyPriority, #stOnlyMega').on('change', function () {
			renderCurrentView();
		});

		$('#stSearch').on('input', function () {
			renderCurrentView();
		});

		$('#stTableHead').on('click', 'th.st-sortable', function () {
			var key = $(this).attr('data-sort');
			if (!key) return;
			if (dexSortKey === key) {
				dexSortDir = -dexSortDir;
			} else {
				dexSortKey = key;
				dexSortDir = (key === 'name' || key === 'tier') ? 1 : -1;
			}
			renderCurrentView();
		});
	});
})(jQuery);
