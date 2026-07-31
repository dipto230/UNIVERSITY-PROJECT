/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, Response, Router } from "express";
import { CategoryController } from "./category.controller";
import { CookieUtils } from "../../utils/cookie";

import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";



const router = Router()

router.post('/', CategoryController.createCategory)
router.get('/', checkAuth(Role.ADMIN, Role.SUPER_ADMIN, Role.VENDOR) ,CategoryController.getAllCategories)
router.delete('/:id', CategoryController.deleteCategory)


export const CategoryRoutes = router