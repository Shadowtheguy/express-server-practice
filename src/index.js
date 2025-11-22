// src/index.js
import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.json());

let gamesStorage = [
  {
    id: 1,
    title: "Pokemon Legends: Z-A",
    price: "$59.99",
    tags: ["Action", "Role-Playing", "Adventure"],
    description:
      "Travel Lumiose City and help its redevelopment while uncovering mysteries and rising to the tops of the brand new ZA Royale!",
  },
  {
    id: 2,
    title: "Undertale",
    price: "$9.99",
    tags: ["Role-Playing", "Story-Based"],
    description:
      "Travel the underground and meet the monsters that inhabit it as you try and find your way out, through peace, or through force.",
  },
];

const sampleGame = {
  id: 1,
  title: "Pokemon Legends: Z-A",
  price: "$59.99",
  tags: ["Action", "Role-Playing", "Adventure"],
  description:
    "Travel Lumiose City and help its redevelopment while uncovering mysteries and rising to the tops of the brand new ZA Royale!",
};

console.log("Seeded Games:", gamesStorage);
export default gamesStorage;

app.get("/happy-birthday", (req, res) => {
  res.json({
    name: "John",
    age: 22,
    greeting: "Happy Birthday!!!",
  });
});

app.get("/1st-favorite", (req, res) => {
  res.json({
    name: "Umbreon",
    bst: 525,
    pokedex:
      "When exposed to the moons aura, the rings on its body glow faintly and it gains a mysterious power.",
    type: "Dark",
    abilities: ["Synchronize", "Inner Focus"],
  });
});

app.get("/2nd-favorite", (req, res) => {
  res.json({
    name: "Falinks",
    bst: 470,
    pokedex:
      "The brass, which is the one that stands at the front and issues orders, is the strongest and smartest of the six.",
    type: "Fighting",
    abilities: ["Battle Armor", "Defiant"],
  });
});

app.get("/3rd-favorite", (req, res) => {
  res.json({
    name: "Sprigatito",
    bst: 310,
    pokedex:
      "Its fluffy fur is similar in composition to plants. This pokemon frequently washes its face to keep it from drying out.",
    type: "Grass",
    abilities: ["Overgrow", "Protean"],
  });
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/games", (req, res) => {
  res.json(gamesStorage);
  res.status(200).json(req.body);

  console.log("GET /games", req.body);
  console.log(gamesStorage);
});

app.get("/api/games/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const games = gamesStorage.find((entry) => entry.id === id);
  console.log("GET /games/:id", req.body);

  if (!games) return res.status(404).json({ error: "Item not found" });

  res.status(200).json(games);
});

app.post("/api/games", (req, res) => {
  const newItem = { id: gamesStorage.length + 1, ...req.body };
  console.log("POST /games", req.body);

  if (!req.body?.title) {
    return res.status(400).json({ error: "Title is required" });
  } else if (!req.body?.price) {
    return res.status(400).json({ error: "Price is required" });
  } else if (!req.body?.tags) {
    return res.status(400).json({ error: "Tags are required" });
  } else if (!req.body?.description) {
    return res.status(400).json({ error: "Description is required" });
  } else {
    gamesStorage.push(newItem);
    res.status(201).json(newItem);
  }
});

app.delete("/api/games/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const removedItem = gamesStorage.find((entry) => entry.id === id);
  console.log("DELETE /games/:id", req.body);

  if (!removedItem) return res.status(404).json({ error: "Item not found " });

  gamesStorage = gamesStorage.filter((entry) => entry.id !== id);
  res.status(200).json({ message: "Item removed successfully" });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
