import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { UserService } from "../user/user.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";
import { VendorService } from "./vendor.service";

const createVendor =   catchAsync(
    async (req: Request, res: Response) => {
        const payload = req.body;
        const result = await VendorService.getAllVendor(payload);
        sendResponse(res, {
            httpStatusCode: status.CREATED,
            success: true,
            message: "Vendor Registered Successfully",
            data: result
        })
    }
)
