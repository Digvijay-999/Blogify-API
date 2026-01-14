const express = require("express");
const app = express();
const PORT = 3000;

// Pokemon Library
const pokemonLibrary = [
  { id: 1, name: "Bulbasaur", type: "Grass/Poison", hp: 45 },
  { id: 2, name: "Ivysaur", type: "Grass/Poison", hp: 60 },
  { id: 3, name: "Venusaur", type: "Grass/Poison", hp: 80 },
  { id: 4, name: "Charmander", type: "Fire", hp: 39 },
  { id: 5, name: "Charmeleon", type: "Fire", hp: 58 },
  { id: 6, name: "Charizard", type: "Fire/Flying", hp: 78 },
  { id: 7, name: "Squirtle", type: "Water", hp: 44 },
  { id: 8, name: "Wartortle", type: "Water", hp: 59 },
  { id: 9, name: "Blastoise", type: "Water", hp: 79 },
  { id: 25, name: "Pikachu", type: "Electric", hp: 35 },
  { id: 26, name: "Raichu", type: "Electric", hp: 60 },
  { id: 39, name: "Jigglypuff", type: "Normal/Fairy", hp: 115 },
  { id: 40, name: "Wigglytuff", type: "Normal/Fairy", hp: 140 }
];

// Routes
app.get("/", (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Pokemon Library</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        h1 { color: #333; text-align: center; }
        .pokemon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
        .pokemon-card { background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .pokemon-card h3 { margin-top: 0; color: #ff6b6b; }
        .pokemon-card p { margin: 8px 0; }
        .type { color: #4ecdc4; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>🔴 Pokemon Library 🔴</h1>
      <div class="pokemon-grid">
        ${pokemonLibrary.map(p => `
          <div class="pokemon-card">
            <h3>#${p.id} ${p.name}</h3>
            <p><span class="type">Type:</span> ${p.type}</p>
            <p><strong>HP:</strong> ${p.hp}</p>
          </div>
        `).join('')}
      </div>
    </body>
    </html>
  `;
  res.send(html);
});

app.get("/api/pokemon", (req, res) => {
  res.json(pokemonLibrary);
});

app.get("/api/pokemon/:id", (req, res) => {
  const pokemon = pokemonLibrary.find(p => p.id === parseInt(req.params.id));
  if (pokemon) {
    res.json(pokemon);
  } else {
    res.status(404).json({ error: "Pokemon not found" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Pokemon Library Server running at http://localhost:${PORT}`);
});