import { Router } from "express";
import { CategoryRoutes } from "../module/category/category.routes";
import { AuthRoutes } from "../module/auth/auth.routes";
import { UserRoute } from "../module/user/user.route";
import { VendorRoutes } from "../module/vendor/vendor.route";


const router = Router()

router.use('/auth', AuthRoutes)
router.use('/categories', CategoryRoutes)
router.use("/users", UserRoute)
router.use("/vendors", VendorRoutes)

export const IndexRoutes = router