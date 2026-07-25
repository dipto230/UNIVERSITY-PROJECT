import status from "http-status";
import z from "zod"
import { TErrorSources } from "../interfaces/error.interface";
export const handleZodError = (err: z.ZodError): TE => {
   const statusCode = status.BAD_REQUEST;
    const message = "Zod Validation Error";
    const errorSources: TErrorSources = [];

    err.issues.forEach(issue => {
      errorSource.push({
        path:issue.path.join(" => "),
        message:issue.message
      })
    })
}