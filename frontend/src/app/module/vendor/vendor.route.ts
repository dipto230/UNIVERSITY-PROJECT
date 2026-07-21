import { Router } from "express";
import { VendorController } from "./vendor.controller";

const router = Router()
router.get("/", VendorController.getAllVendors)

export const VendorRoutes = router