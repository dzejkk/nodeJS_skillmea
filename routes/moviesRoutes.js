const express = require("express");
const router = express.Router();
const moviesController = require("../controllers/moviesController");

router.get("/:id", moviesController.getMoviesById);
router.get("/", moviesController.getMovies);
router.post("/", moviesController.createMovie);
router.delete("/:id", moviesController.deleteMovie);
router.patch("/:id", moviesController.editMovie);

module.exports = router;
