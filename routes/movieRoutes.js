import express from 'express';
import { getMovies, getMovieById, addMovie, deleteMovie, editMovie } from '../controllers/movieController.js';
import { upload } from '../config/multer.js';

const router = express.Router();

router.get('/', getMovies);
router.post('/', upload.single('poster'), addMovie);
router.get('/:id', getMovieById);
router.put('/:id', upload.single('poster'), editMovie);
router.delete('/:id', deleteMovie);

export default router;