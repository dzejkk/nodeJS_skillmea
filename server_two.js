const express = require("express");
const app = express();
const PORT = 3000;
const moviesRoutes = require("./routes/moviesRoutes");

/////////////////////////////////////////////

app.use(express.json()); // middleware, for parsing json
app.use(express.urlencoded({ extended: true })); // for parsing www-forms

////////////////*START*/////////////////////

app.get("/", (req, res) => {
  res.send({ message: "Vitajte na  CFDS fake out" });
});

app.use("/movies", moviesRoutes);

/// vseobecna cesta
app.get("/{*path}", (req, res) => {
  res.send({ message: "upps u are in wrong adress" });
});

//start of server
app.listen(PORT, () => {
  console.log({ message: "server is running on port: 3000" });
});
