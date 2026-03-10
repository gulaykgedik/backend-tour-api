import { BaseError } from "../utils/errors.js";


const errorhandler = (err, req, res, next) => {

    if (!(err instanceof BaseError) ){
        console.error("Beklenmeyen Hata:", err);
        err = new BaseError("Internal Server Error", 500, "INTERNAL_SERVER_ERROR");
    }
    const response ={
        status: err.status || "error",
        message: err.message || "Internal Server Error",
        code: err.errorCode || null,
    }

    if (process.env.NODE_ENV === "development") {
  response.stack;
    }
    res.status(err.statusCode || 500).json(response);
};

export default errorhandler;