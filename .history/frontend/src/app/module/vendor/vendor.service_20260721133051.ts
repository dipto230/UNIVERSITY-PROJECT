import { prisma } from "../../lib/prisma"

const getAllVendor = async()=>{
    const vendors = await prisma.vendors.findMany({
        include: {
            user: true,
            categories: {
                include: {
                    category: true
                }
            }
        }
        
    })
    return vendors
}
export const VendorService = {
    getAllVendor
}