const express = require("express");
const app = express();
const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

// Route for /greetings/:username
app.get("/greetings/:username", (req, res) => {
  const username = req.params.username;
  res.send(`Hello there, ${username}!`);
});

app.get("/roll/:number", (req, res) => {
  const num = Number(req.params.number);
  if (isNaN(num)) {
    res.send("You must specify a number.");
  } else {
    const roll = Math.floor(Math.random() * (num + 1));
    res.send(`You rolled a ${roll}.`);
  }
});

app.get("/collectibles/:index", (req, res) => {
  if (req.params.index >= collectibles.length || Number(req.params.index) < 0) {
    res.send("This item is not yet in stock. Check back soon!");
  } else {
    res.send(
      `So, you want the ${collectibles[req.params.index].name}? For ${
        collectibles[req.params.index].price
      }, it can be yours!`
    );
  }
});

/*
Task: Create a route /shoes that filters the list of shoes based on query parameters.

Query Parameters:

min-price: Excludes shoes below this price.
max-price: Excludes shoes above this price.
type: Shows only shoes of the specified type.
No parameters: Responds with the full list of shoes.
*/

app.get("/shoes", (req, res) => {
  const queryFilter = req.query;
  let filteredShoes = shoes;
  if (queryFilter.type) {
    filteredShoes = filteredShoes.filter(
      (shoe) => shoe.type === queryFilter.type
    );
  }
  if (queryFilter["min-price"]) {
    const minPrice = Number(queryFilter["min-price"]);
    if (!isNaN(minPrice)) {
      filteredShoes = filteredShoes.filter((shoe) => shoe.price >= minPrice);
    }
  }
  if (queryFilter["max-price"]) {
    const maxPrice = Number(queryFilter["max-price"]);
    if (!isNaN(maxPrice)) {
      filteredShoes = filteredShoes.filter((shoe) => shoe.price <= maxPrice);
    }
  }
  res.send(filteredShoes);
});

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
