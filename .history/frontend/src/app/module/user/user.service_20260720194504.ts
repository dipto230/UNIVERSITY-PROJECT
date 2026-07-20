import { ICreateVendorPayload } from "./user.interface";
import { Category } from '../../../../prisma/src/generated/prisma/browser';

const createVendor = async (payload: ICreateVendorPayload) => {
    const categories = Category
}