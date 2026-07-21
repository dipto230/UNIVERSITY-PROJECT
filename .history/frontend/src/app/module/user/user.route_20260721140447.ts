import { Request, Router } from "express";
import { UserController } from "./user.controller";

const router = Router()

router.post("/create-vendor",(req:Request, res:)=>{}, UserController.createVendor)
export const UserRoute = router