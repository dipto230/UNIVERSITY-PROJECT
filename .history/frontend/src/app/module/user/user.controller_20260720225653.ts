import { Request } from "express";
import { catchAsync } from "../../shared/catchAsync";

const createVendor = catchAsync(
    async(req:Request, res:Response)
)