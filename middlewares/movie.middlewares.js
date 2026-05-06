const BadRequestResponse = {
    success: false,
    err: "",
    data: {},
    message: "bad request"

}


const ValidateCreateMovieRequest = async (req, res, next) => {

    if (!req.body.name){
        BadRequestResponse.err = "the movie is not presentin the body"
        return res.status(400).json({BadRequestResponse});         
        
    }

    if(!req.body.description){
        BadRequestResponse.err = "the description of the movie is not present"
        return res.status(400).json({BadRequestResponse})
    }

    if(!req.body.casts || !(req.body.casts instanceof Array) || req.body.casts.length<=0){
        BadRequestResponse.err = "the cast  of the movie is not present"
        return res.status(400).json({BadRequestResponse})
    }

    if(!req.body.trailerUrl){
        BadRequestResponse.err = "the trailer of the movie is not present"
        return res.status(400).json({BadRequestResponse})
    }

    if(!req.body.releaseDate){
        BadRequestResponse.err = "the trailer of the movie is not present"
        return res.status(400).json({BadRequestResponse})
    }

    if(!req.body.director){
        BadRequestResponse.err = "the director of the movie is not present"
        return res.status(400).json({BadRequestResponse})
    }


    next();

}
module.exports = {
    ValidateCreateMovieRequest
}