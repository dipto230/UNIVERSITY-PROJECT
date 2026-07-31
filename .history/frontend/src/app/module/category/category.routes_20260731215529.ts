import { NextFunction, Request, Response, Router } from "express";
import { CategoryController } from "./category.controller";



const router = Router()

router.post('/', CategoryController.createCategory)
router.get('/', (req: Request, res: Response, next: NextFunction) => {
    const accessToken = cookieUt
} ,CategoryController.getAllCategories)
router.delete('/:id', CategoryController.deleteCategory)


export const CategoryRoutes = router