import { Category } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ICreateVendorPayload } from "./user.interface";

const createVendor = async (payload: ICreateVendorPayload) => {
    const categoryId: Category[] = [];
    for (const category of payload.category) {
        const category = await prisma.category.findUnique({
            where: {
                id: categoryId
            }
        })
    }
}