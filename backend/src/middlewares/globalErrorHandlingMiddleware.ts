// We created App error files,httpConfig .ts and app error
//The purpose of this file is to handle errors centrally instead of writing error-handling logic in every controller.
import { ErrorRequestHandler, Response } from "express";
import { HTTPSTATUS } from "../config/http.config";
import { AppError } from "../utils/appError";
import { z, ZodError } from "zod";
import { ErrorCodeEnum } from "../enums/errorCode.enum";
// import { ErrorCodeEnum } from "../enums/errorCode.enum";
// /What does ?. mean?
// This is called optional chaining.
// It prevents an error when accessing a property on a value that is null or undefined.
const formatZodError = (res: Response,error:z.ZodError) => {
    //helper function
    //Its responsibility is to convert Zod's validation errors into a structured JSON response.
    const errors = error?.issues?.map((err) => ({
    field: err.path.join("."), // location of the invalid field
    message: err.message,
}));
return res.status(HTTPSTATUS.BAD_REQUEST).json({
    message: "Validation failed",
    errors: errors,
    errorCode: ErrorCodeEnum.VALIDATION_ERROR,
  });
}

export const errorhandler : ErrorRequestHandler = (
    error,req,res,next
): any => {
    //Logging error
    console.error(`Error Occurred on PATH : ${req.path}`,error);
    if (error instanceof SyntaxError) 
        {
            return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: "Invalid JSON format. Please check your request body.",
            });
        }
        if (error instanceof ZodError) {
    return formatZodError(res, error);
  }

  if (error instanceof AppError) 
    {
    return res.status(error.statusCode).json({
      message: error.message,
      errorCode: error.errorCode,
    });
  }

  return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
    message: "Internal Server Error",
    error: error?.message || "Unknow error occurred",
  });
}