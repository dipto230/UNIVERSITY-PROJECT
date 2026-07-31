/* eslint-disable @typescript-eslint/no-explicit-any */
import {  Router } from "express";
import { CategoryController } from "./category.controller";


import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";



const router = Router()

router.post('/', checkAuth(Role.ADMIN, Role.SUPER_ADMIN, Role.VENDOR), CategoryController.createCategory)
router.get('/',CategoryController.getAllCategories)
router.delete('/:id', checkAuth(Role.ADMIN, Role.SUPER_ADMIN, Role.VENDOR), CategoryController.deleteCategory)


export const CategoryRoutes = router