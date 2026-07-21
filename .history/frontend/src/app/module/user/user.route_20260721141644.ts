import { NextFunction, Request, Response, Router } from "express";
import { UserController } from "./user.controller";
import z from "zod";

const createVendorZodSchema = z.object({
    password: z.string("Password is required").min(6, "Password must be at last 6 characters").max(20, "Password must be at most 20 characters"),
    vendor: z.object({
        name: z.string("Name is required").min(5, "Name must be at least 5 characters").max(30, "Name must be at most 30 characters"),
        email: z.email("Invalid email address"),
        profilePhoto: z.string().optional().default(""),
        contactNumber: z.string().min(1, "Contact number is required"),

       alternateContactNumber: z.string().optional().default(""),

    address: z.string().min(1, "Address is required"),

        city: z.string().min(1, "City is required"),
    
    })

})

const router = Router()

router.post("/create-vendor",(req:Request, res:Response, next:NextFunction)=>{}, UserController.createVendor)
export const UserRoute = router