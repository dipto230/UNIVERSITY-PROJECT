import { Category } from "../../../generated/prisma/client";
import { ICreateVendorPayload } from "./user.interface";

const createVendor = async (payload: ICreateVendorPayload) => {
    const categories: Category[] = [];
    for (const category of payload.category) {
        
    }
}