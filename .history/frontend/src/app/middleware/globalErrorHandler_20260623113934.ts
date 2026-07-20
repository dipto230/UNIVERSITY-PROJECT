import { NextFunction, Request, Response } from "express";
import { envVars } from "../../config/env";

/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    //   console.log(err);
    if (envVars.NODE_ENV === 'development') {
        console.log("Error from Global Error Handler", err);
    }
    const statusCode: number = 500;
    const message: string = 'Internal Server Error'
    
  res.status(statusCode).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  })
}