import status from "http-status";

export const handleZodError = (err: any) => {
   const statusCode = status.BAD_REQUEST;
   const message = "Zod Validation Error";

    err.issues.forEach(issue => {
      errorSource.push({
        path:issue.path.join(" => "),
        message:issue.message
      })
    })
}