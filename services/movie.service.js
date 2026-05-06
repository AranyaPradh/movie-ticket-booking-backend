const Movie = require('../models/movies.model');

const createMovie = async (data) =>{
    try {
        const movie = await Movie.create(data);
        return movie;
    } catch (error) {
        if (error.name == 'ValidationError'){
            let err = {};
            Object.keys(error.errors).forEach((key) =>{
                err[key] = error.errors[key].message;

            });
            console.log(err);
            return {err: err, code: 422};

        } else {
            throw new error;
        }
        
    }

}

const deleteMovie = async (id) =>{
    const response = await Movie.findByIdAndDelete(id);
    return response;
}

const getMovieById = async (id) =>{
    const movie = await Movie.findById(id);
    if(!movie){
        return {
            err:"No movie found for this corresponding movie id",
            code: 404
        }
    }
    return movie;
}

const updateMovie = async (id, data) =>{
    try{
        const movie = await Movie.findOneAndUpdate({_id: id}, data, {new:true, runValidators:true});
        return movie;
    } catch (err){
        if (error.name == 'ValidationError'){
            let err = {};
            Object.keys(error.errors).forEach((key) =>{
                err[key] = error.errors[key].message;

            });
            console.log(err);
            return {err: err, code: 422};

        } else {
            throw new error;
        }

    }
}

const fetchMovies = async (filter) => {

    let query = {}
    if(filter.name){
        query.name = filter.name;

    }
    let movies = await Movie.find(query)
    if(!movies){
        return {
            err: 'not able to fetch movie',
            code: 404
        }
    }
    return movies;

}

module.exports = {
    getMovieById,
    createMovie,
    deleteMovie,
    updateMovie,
    fetchMovies
}