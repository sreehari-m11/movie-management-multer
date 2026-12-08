import mongoose from "mongoose";
import Movie from "../models/Movie.js";

const addMovie = async (req, res) => {
    const { name, director, hero, heroine, genre, year, rating, description } = req.body;

    if (!req.file) {
        return res.status(400).json({
            message: "Movie poster is required"
        })
    }
    const poster = '/uploads/' + req.file.filename;

    if (!name || !director || !hero || !heroine || !genre || !year || !rating || !description) {
        return res.status(400).json({
            message: "All fields must be filled"
        })
    }


    const movie = {
        name,
        director,
        hero,
        heroine,
        genre,
        year,
        rating,
        description,
        poster
    }
    try {
        const newMovie = new Movie(movie);
        await newMovie.save();
        res.status(201).json({
            message: "New movie added successfuly"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Failed adding movie"
        })
    }
}

const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find()
        if (!movies.length) {
            return res.json({
                message: "There are no movies to display",
                movies
            })
        }
        res.status(200).json({
            message: "Movies fetched successfuly",
            movies
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Failed fetching movies"
        })
    }
}

const getMovieById = async (req, res) => {
    const { id } = req.params;
    try {
        const movie = await Movie.findById(id);
        if (!movie) {
            return res.status(400).json({
                message: "Movie not found"
            })
        }
        res.status(200).json({
            message: "Movie fetched successfuly",
            movie
        })
    } catch {
        console.log(err)
        res.status(500).json({
            message: "Failed fetching movie"
        })
    }
}


const editMovie = async (req, res) => {
    const { id } = req.params;
    const { name, director, hero, heroine, genre, year, rating, description } = req.body;

    if (!name || !director || !hero || !heroine || !genre || !year || !rating || !description) {
        return res.status(400).json({
            message: "All fields must be filled"
        })
    }
    let poster;
    if (req.file) {
        poster = '/uploads/' + req.file.filename;
    }
    try {
        const movie = await Movie.findById(id);
        if (!movie) {
            return res.status(400).json({
                message: "Movie not found"
            })
        }
        let editedMovie;
        if (req.file) {
            editedMovie = await Movie.findByIdAndUpdate(id, { name, director, hero, heroine, genre, year, rating, description, poster }, { new: true, runValidators: true });
        } else {
            editedMovie = await Movie.findByIdAndUpdate(id, { name, director, hero, heroine, genre, year, rating, description }, { new: true, runValidators: true });
        }
        res.status(200).json({
            message: "Movie details updated successfuly",
            editedMovie
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Failed editing movie"
        })
    }
}


const deleteMovie = async (req, res) => {
    const { id } = req.params;
    try {
        const movie = await Movie.findById(id);
        if (!movie) {
            return res.status(400).json({
                message: "Movie not found"
            })
        }
        const deletedMovie = await Movie.findByIdAndDelete(id);
        res.status(200).json({
            message: "Movie deleted successfuly"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Movie deletion failed"
        })
    }
}


export { getMovies, getMovieById, addMovie, deleteMovie, editMovie }