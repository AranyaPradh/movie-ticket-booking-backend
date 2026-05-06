const Movie = require('../models/movies.model');
const movieService = require('../services/movie.service');
const {errorResponseBody,successResponseBody} = require('../utils/responseBody');



const createMovie = async (req, res) =>{
    try{
        const response = await movieService.createMovie(req.body);
        if (response.err){
            errorResponseBody.err = response.err;
            errorResponseBody.code = response.code;
            errorResponseBody.message = "validation failed on few parameters on req body";
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "successfully create the movie";
        return res.status(200).json({successResponseBody});

    } catch (err){
        console.log(err)
        return res.status(500).json({errorResponseBody})
    }

}

const deleteMovie = async (req, res) =>{
    try{
        const response = await movieService.deleteMovie(req.params.id);
        successResponseBody.data = response;
        successResponseBody.message = "successfully delete the movie";
        return res.status(200).json({successResponseBody});
    } catch (err) {
        console.log(err)
        return res.status(500).json({errorResponseBody});
    }


}

const getMovie =  async (req, res) =>{
    try{
        const response = await movieService.getMovieById(req.params.id);
        if(response.err){
            errorResponseBody.err= response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json({successResponseBody});

    } catch (err){
        console.log(err)
         return res.status(500).json({errorResponseBody});

    }
}

const updateMovie = async (req, res) =>{
    try{
        const response = await movieService.updateMovie(req.params.id, req.body);
        if (response.err){
            errorResponseBody.data = err.response;
            errorResponseBody.message = "the update we try to apply doesnot work";
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.data = response;
        return res.status(201).json(successResponseBody);
    } catch (err) {
        console.log(err);
        errorResponseBody.data = err;
        return res.status(500).json(errorResponseBody);

    }
}

const getMovies = async (req, res) =>{
    try{
         const response = await movieService.fetchMovies(req.query);
         if(response.err){
            errorResponseBody.data = err.response;
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.data = response;
        return res.status(201).json(successResponseBody);
    }catch(error){
        console.log(Err);
        errorResponseBody.data = err;
        return res.status(500).json(errorResponseBody);

    }
}


module.exports = {
    createMovie,
    deleteMovie,
    getMovie,
    updateMovie,
    getMovies
}