import { NextFunction, Request, Response, Router } from "express";
import { UserController } from "./user.controller";
import z from "zod";

const createVendorZodSchema = z.object({
    password: z.string("")

})

const router = Router()

router.post("/create-vendor",(req:Request, res:Response, next:NextFunction)=>{}, UserController.createVendor)
export const UserRoute = router