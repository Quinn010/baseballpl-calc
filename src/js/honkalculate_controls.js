/* global GENERATION, currentMod */
$.fn.DataTable.ColVis.prototype._fnDomColumnButton = function (i) {
	var
		that = this,
		column = this.s.dt.aoColumns[i],
		dt = this.s.dt;

	var title = this.s.fnLabel === null ?
		column.sTitle :
		this.s.fnLabel(i, column.sTitle, column.nTh);

	return $(
		'<li ' + (dt.bJUI ? 'class="ui-button ui-state-default"' : '') + '>' +
		'<label>' +
		'<input type="checkbox" />' +
		'<span>' + title + '</span>' +
		'</label>' +
		'</li>'
	)
		.click(function (e) {
			var showHide = !$('input', this).is(":checked");
			if (e.target.nodeName.toLowerCase() !== "li") {
				showHide = !showHide;
			}

			/* Need to consider the case where the initialiser created more than one table - change the
			 * API index that DataTables is using
			 */
			var oldIndex = $.fn.dataTableExt.iApiIndex;
			$.fn.dataTableExt.iApiIndex = that._fnDataTablesApiIndex();

			// Optimisation for server-side processing when scrolling - don't do a full redraw
			if (dt.oFeatures.bServerSide) {
				that.s.dt.oInstance.fnSetColumnVis(i, showHide, false);
				that.s.dt.oInstance.fnAdjustColumnSizing(false);
				if (dt.oScroll.sX !== "" || dt.oScroll.sY !== "") {
					that.s.dt.oInstance.oApi._fnScrollDraw(that.s.dt);
				}
				that._fnDrawCallback();
			} else {
				that.s.dt.oInstance.fnSetColumnVis(i, showHide);
			}

			$.fn.dataTableExt.iApiIndex = oldIndex; /* Restore */

			if ((e.target.nodeName.toLowerCase() === 'input' || e.target.nodeName.toLowerCase() === 'li') && that.s.fnStateChange !== null) {
				that.s.fnStateChange.call(that, i, showHide);
			}
		})[0];
};

$.fn.dataTableExt.oSort['damage100-asc'] = function (a, b) {
	return parseFloat(a) - parseFloat(b);
};
$.fn.dataTableExt.oSort['damage100-desc'] = function (a, b) {
	return parseFloat(b) - parseFloat(a);
};

$.fn.dataTableExt.oSort['damage48-asc'] = function (a, b) {
	return parseInt(a) - parseInt(b);
};
$.fn.dataTableExt.oSort['damage48-desc'] = function (a, b) {
	return parseInt(b) - parseInt(a);
};

function performCalculations() {
	var attacker, defender;
	var selectedTiers = getSelectedTiers();
	var setOptions = getSetOptions();
	var dataSet = [];
	var pokeInfo = $("#p1");
	for (var i = 0; i < setOptions.length; i++) {
		if (setOptions[i].id && typeof setOptions[i].id !== "undefined") {
			var opt = setOptions[i];
			var isBlank = opt.set === "Blank Set";
			var isCustom = !!opt.isCustom;
			var isSample = !isCustom && !isBlank;
			var include =
				(selectedTiers.indexOf("SampleSets") !== -1 && isSample) ||
				(selectedTiers.indexOf("CustomSets") !== -1 && isCustom) ||
				(selectedTiers.indexOf("AllDex") !== -1 && isBlank);
			if (include) {
				var field = createField();
				if (mode === "one-vs-all") {
					attacker = createPokemon(pokeInfo);
					defender = createPokemon(opt.id);
				} else {
					attacker = createPokemon(opt.id);
					defender = createPokemon(pokeInfo);
					field.swap();
				}
				if (attacker.ability === "Rivalry") {
					attacker.gender = "N";
				}
				if (defender.ability === "Rivalry") {
					defender.gender = "N";
				}
				var damageResults = calculateMovesOfAttacker(GENERATION, attacker, defender, field);
				attacker = damageResults[0].attacker;
				defender = damageResults[0].defender;
				var result, minMaxDamage, minDamage, maxDamage, minPercentage, maxPercentage, minPixels, maxPixels;
				var highestDamage = -1;
				var data = [opt.id];
				for (var n = 0; n < 4; n++) {
					result = damageResults[n];
					minMaxDamage = result.range();
					minDamage = minMaxDamage[0];
					maxDamage = minMaxDamage[1];
					minPercentage = Math.floor(minDamage * 1000 / defender.maxHP()) / 10;
					maxPercentage = Math.floor(maxDamage * 1000 / defender.maxHP()) / 10;
					minPixels = Math.floor(minDamage * 48 / defender.maxHP());
					maxPixels = Math.floor(maxDamage * 48 / defender.maxHP());
					if (maxDamage > highestDamage) {
						highestDamage = maxDamage;
						while (data.length > 1) {
							data.pop();
						}
						data.push(attacker.moves[n].name.replace("Hidden Power", "HP"));
						data.push(minPercentage + " - " + maxPercentage + "%");
						data.push(minPixels + " - " + maxPixels + "px");
						data.push(attacker.moves[n].bp === 0 ? 'nice move' : (result.kochance(false).text || 'possibly the worst move ever'));
					}
				}
				data.push((mode === "one-vs-all") ? defender.types[0] : attacker.types[0]);
				data.push(((mode === "one-vs-all") ? defender.types[1] : attacker.types[1]) || "");
				data.push(((mode === "one-vs-all") ? defender.ability : attacker.ability) || "");
				data.push(((mode === "one-vs-all") ? defender.item : attacker.item) || "");
				dataSet.push(data);
			}
		}
	}
	var pokemon = mode === "one-vs-all" ? attacker : defender;
	if (pokemon) pokeInfo.find(".sp .totalMod").text(pokemon.stats.spe);
	table.rows.add(dataSet).draw();
}

function getSelectedTiers() {
	var selectedTiers = $('.tiers input:checked').map(function () {
		return this.id;
	}).get();
	return selectedTiers;
}

function calculateMovesOfAttacker(genOrMod, attacker, defender, field) {
	var results = [];
	for (var i = 0; i < 4; i++) {
		results[i] = calc.calculate(genOrMod, attacker, defender, attacker.moves[i], field);
	}
	return results;
}

$(".gen").change(function () {
	$(".tiers input").prop("checked", false);
	$("#SampleSets").prop("checked", true);

	if ($.fn.DataTable.isDataTable("#holder-2")) {
		table.clear();
		constructDataTable();
		placeBsBtn();
	}
});

function adjustTierBorderRadius() {
}

var table;
function constructDataTable() {
	table = $("#holder-2").DataTable({
		destroy: true,
		columnDefs: [
			{
				targets: [3, 5, 6, 7, 8],
				visible: false,
				searchable: false
			},
			{
				targets: [2],
				type: 'damage100'
			},
			{
				targets: [3],
				type: 'damage48'
			},
			{targets: [4],
				iDataSort: 2
			}
		],
		dom: 'C<"clear">fti',
		colVis: {
			exclude: (gen > 2) ? [0, 1, 2] : (gen === 2) ? [0, 1, 2, 7] : [0, 1, 2, 7, 8],
			stateChange: function (iColumn, bVisible) {
				var column = table.settings()[0].aoColumns[iColumn];
				if (column.bSearchable !== bVisible) {
					column.bSearchable = bVisible;
					table.rows().invalidate();
				}
			}
		},
		paging: false,
		scrollX: Math.floor(dtWidth / 100) * 100, // round down to nearest hundred
		scrollY: dtHeight,
		scrollCollapse: true
	});
	$(".dataTables_wrapper").css({"max-width": dtWidth});
}

function placeBsBtn() {
	var honkalculator = "<button style='position:absolute' class='bs-btn bs-btn-default'>Honkalculate</button>";
	$("#holder-2_wrapper").prepend(honkalculator);
	$(".bs-btn").click(function () {
		var formats = getSelectedTiers();
		if (!formats.length) {
			$(".bs-btn").popover({
				content: "No format selected",
				placement: "right"
			}).popover('show');
			setTimeout(function () { $(".bs-btn").popover('destroy'); }, 1350);
		}
		table.clear();
		performCalculations();
	});
}

$(".mode").change(function () {
	var modParam = (typeof currentMod !== 'undefined' && currentMod) ? currentMod : 'toho';
	var params = new URLSearchParams(window.location.search);
	params.set('mod', modParam);
	if ($("#one-vs-one").prop("checked")) {
		params.delete('mode');
		var qs = '' + params;
		window.location.replace('index.html' + (qs.length ? '?' + qs : ''));
	} else if ($("#speedtiers").prop("checked")) {
		params.delete('mode');
		var qs = '' + params;
		window.location.replace('speedtiers.html' + (qs.length ? '?' + qs : ''));
	} else {
		params.set('mode', $(this).attr("id"));
		window.location.replace('honkalculate.html?' + params);
	}
});

$(".tiers input").change(function () {
	var type = $(this).attr("type");
	$(".tiers input").not(":" + type).prop("checked", false);
});

function setLevel(lvl) {
	$('.level').val(lvl);
	$('.level').keyup();
	$('.level').popover({
		content: "Level has been set to " + lvl,
		placement: "right"
	}).popover('show');
	setTimeout(function () { $('.level').popover('destroy'); }, 1350);
}

$(".set-selector").change(function () {
});

var dtHeight, dtWidth;
$(document).ready(function () {
	var params = new URLSearchParams(window.location.search);
	window.mode = params.get("mode");
	if (window.mode) {
		if (window.mode === "speedtiers") {
			params.delete('mode');
			var qs = '' + params;
			window.location.replace('speedtiers.html' + (qs.length ? '?' + qs : ''));
			return;
		} else if (window.mode !== "one-vs-all" && window.mode !== "all-vs-one") {
			window.location.replace('index.html?' + params);
			return;
		}
	} else {
		window.mode = "one-vs-all";
	}

	$("#" + mode).prop("checked", true);
	$("#holder-2 th:first").text((mode === "one-vs-all") ? "Defender" : "Attacker");
	$("#holder-2").show();
	if (!$('.tiers input:checked').length) {
		$("#SampleSets").prop("checked", true);
	}

	calcDTDimensions();
	constructDataTable();
	placeBsBtn();
});

function calcDTDimensions() {
	$("#holder-2").DataTable({
		dom: 'C<"clear">frti'
	});

	var theadBottomOffset = getBottomOffset($(".sorting"));
	var heightUnderDT = getBottomOffset($("#holder-0")) - getBottomOffset($("#holder-2 tbody"));
	dtHeight = $(document).height() - theadBottomOffset - heightUnderDT;
	dtWidth = $(window).width() - $("#holder-2").offset().left;
	dtWidth -= 2 * parseFloat($("#holder-0").css("padding-right"));
}

function getBottomOffset(obj) {
	return obj.offset().top + obj.outerHeight();
}
