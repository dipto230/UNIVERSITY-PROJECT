import status from "http-status";
import z from "zod"
export const handleZodError = (err: z.ZodError) => {
   const statusCode = status.BAD_REQUEST;
    const message = "Zod Validation Error";
    const errorSources : T

    err.issues.forEach(issue => {
      errorSource.push({
        path:issue.path.join(" => "),
        message:issue.message
      })
    })
}