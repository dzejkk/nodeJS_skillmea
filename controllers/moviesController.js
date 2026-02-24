const moviesModels = require("../models/moviesModels");

//Controllers
const getMovies = (req, res) => {
  const movies = moviesModels.getAllMoviesSorted();
  if (movies) {
    return res.send(movies);
  }
  res.status(400).send({ message: "no movies found" });
};
const getMoviesById = (req, res) => {
  const { id } = req.params;
  const movie = moviesModels.getMovieById(id);
  if (!movie) {
    res.set("Content-type", "text/plain");
    return res.status(404).send("Film nebol najdeny");
  }
  res.set("Content-type", "text/plain"); //express to nastavuje automaticky, ale mozeme to zmenit
  res.set("X-powered-By", "MovieAPI");
  res.send(movie);
};

const createMovie = (req, res) => {
  console.log("REQ BODY:", req.body); // for curl

  const { title, genre, rating } = req.body;

  if (!title || !genre || !rating) {
    res.status(400).send({ message: "title,genre and rating are mandatory" });
  }
  // simualting fake db
  moviesModels.addNewMovie({ title, genre, rating });
  ////////////////////////

  res.status(201).send({
    message: `film ${title} bol uspesne vytvoreny, zaner: ${genre}, hodnotenie ${rating}`,
  });
};


// tu som skoncil
const deleteMovie = (req, res) => {
  const { id } = req.params;
  const movieToDelete = movies.find((movie) => movie.id === id);

  if (!movieToDelete) {
    res.status(400).send({ message: "film podla id nebol najdeny" });
  }

  movies = movies.filter((movie) => movie.id !== id);

  res.send({ message: `movie with id: ${id} was deleted` });
};

const editMovie = (req, res) => {
  console.log("REQUEST", req);
  const { id } = req.params;
  const { rating } = req.body;

  movies.forEach((movie) => {
    if (movie.id === id) {
      movie.rating = rating;
    }
  });

  res.send({
    message: `film s id: ${id}  bol aktualizovany na rating ${rating}`,
  });
};

module.exports = {
  getMoviesById,
  getMovies,
  createMovie,
  deleteMovie,
  editMovie,
};
