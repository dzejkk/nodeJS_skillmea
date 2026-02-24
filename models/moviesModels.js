// fake db
let movies = [
  { id: crypto.randomUUID(), title: "Matrix", rating: 8.9 },
  { id: crypto.randomUUID(), title: "Lord Of The Rings", rating: 9.9 },
  { id: crypto.randomUUID(), title: "Wild Django", rating: 7.8 },
];
//

const getAllMoviesSorted = () => {
  const sortedMovies = movies.sort((a, b) => b.rating - a.rating);
  return sortedMovies;
};

function getMovieById(id) {
  const movie = movies.find((movie) => movie.id === id);
  return movie;
}

function addNewMovie(data) {
  const newMovie = { ...data, id: crypto.randomUUID() };
  movies.push(newMovie);
}

function deleteMovieById(id) {
  const index = movies.findIndex((movie) => movie.id === id);

  if (index === -1) {
  }
}

module.exports = { getAllMoviesSorted, getMovieById, addNewMovie };
