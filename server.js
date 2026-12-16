const express = require("express");
const calc = require("./calc");
const app = express();
const PORT = Number(process.env.PORT) || 8080;
app.listen(PORT, () => {
	console.log("Server running on port " + PORT);
});

// parse application/json
app.use(express.json())

app.get("/calculate",(req, res, next) => {
	const body = req.body || {};
	const modId = body.mod || req.query.mod;
	const gen = (modId && calc.MOD_IDS && calc.MOD_IDS.indexOf(modId) !== -1)
		? calc.Generations.getMod(modId)
		: calc.Generations.get((typeof body.gen === 'undefined') ? 9 : body.gen);
	let error = "";
	if(typeof body.attackingPokemon === 'undefined')
		error += "attackingPokemon must exist and have a valid pokemon name\n";
	if(typeof body.defendingPokemon === 'undefined')
		error += "defendingPokemon must exist and have a valid pokemon name\n";
	if(error)
		throw new Error(error)
	const result = calc.calculate(
		gen,
		new calc.Pokemon(gen, body.attackingPokemon, body.attackingPokemonOptions),
		new calc.Pokemon(gen, body.defendingPokemon, body.defendingPokemonOptions),
		new calc.Move(gen, body.moveName),
		new calc.Field((typeof body.field === 'undefined') ? undefined : body.field)
	);
	res.json(result);
})

app.use(express.static('dist'))
