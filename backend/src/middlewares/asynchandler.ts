//in Express: handling errors from asynchronous controllers 
// and forwarding them to your global error handler.
import { NextFunction, Request, Response } from "express";


type AsyncControllerType = (
    req:Request,
    res:Response,
    next:NextFunction
) => Promise<any>;
// custom creates typeScript type

export const asyncHandler =
  (controller: AsyncControllerType): AsyncControllerType =>
  async (req, res, next) => {
    try 
    {
      await controller(req, res, next);
    } 
    catch (error) 
    {
       next(error);
//      This forwards the error to Express's error-handling middleware.
//      Remember our previous lesson?
//      Your global errorHandler receives that error and generates the appropriate HTTP response.
    }
};

//It is a higher-order function: a function that accepts another function and returns a new function.
// Understand the two functions:
// - Outer function: accepts the controller.
// - Inner function: executes that controller.
