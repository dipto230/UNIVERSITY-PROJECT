import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";

import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";
import { VendorService } from "./vendor.service";

const getAllVendors =   catchAsync(
    async (req: Request, res: Response) => {
      
        const result = await VendorService.getAllVendor();
        sendResponse(res, {
            httpStatusCode: status.OK,
            success: true,
            message: "Vendor Fetched Successfully",
            data: result
        })
    }
)
const get
export const VendorController = {
    getAllVendors
}
