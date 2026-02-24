const express = require("express");
const app = express();
const PORT = 3000;

// '/' -> homepage
// '/about'-> info about us
// '/contact' -> contact form

// routes
app.get("/", (req, res) => {
  res.send("<h1>welcome to the home page , ou yea</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h1>Welcome from about us</h1>");
});

app.get("/contact", (req, res) => {
  res.send("<h1>Wlecome from contact page</h1>");
});

// dynamicka cesta ":"
app.get("/contacts/:id", (req, res) => {
  res.send(`Dynamicka URL o kontakte: ${req.params.id}`);
});

// viac dynamickych ciest
app.get("/books/:categoria/:kniha", (req, res) => {
  const category = req.params.categoria;
  const nameOfBook = req.params.kniha;

  res.send(`si v karegorii ${category} a citas knihu ${nameOfBook}`);
});

// Vyuzitie query parametrov

app.get("/books", (req, res) => {
  console.log(req.query);

  const { category, Author } = req.query;

  if (!category && !Author) {
    return res.status(400).send("chybaju povinne parametre");
  }
  res.send(`Vyhladavanie podla kategorie: ${category} a autora: ${Author}`);
});

///////////////////////////

// 404 musi byt vzdy na spodku
// server paruju smerom od vrchu

app.get("/{*path}", (req, res) => {
  // upgrade  Express 5 must use {*path}
  res.send("ups...this page  dont exists");
});

/*start*/
app.listen(PORT, () => {
  console.log("server is running");
});

console.log(app);
