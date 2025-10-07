const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

router.get('/api/movies', movieController.listMovies);
router.get('/api/movies/:id', movieController.getMovieById);
router.post('/api/movies', movieController.createMovie);
router.put('/api/movies/:id', movieController.updateMovie);
router.delete('/api/movies/:id', movieController.deleteMovie);

module.exports = router;
