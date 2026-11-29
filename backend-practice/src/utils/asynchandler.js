
//THERE ARE 2  METHODS TO CREATE THIS
//WE ARE USING ASYNC FUNCTION

const asynchandler = (requesthandler) =>  {
    return(req,res,next) =>{

        Promise.resolve(requesthandler(req,res,next)).catch((err) => next(err))
    }



} 

export {asynchandler}



