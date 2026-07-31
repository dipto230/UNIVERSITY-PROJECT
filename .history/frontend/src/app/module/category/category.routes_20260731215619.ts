import { NextFunction, Request, Response, Router } from "express";
import { CategoryController } from "./category.controller";
import { CookieUtils } from "../../utils/cookie";



const router = Router()

router.post('/', CategoryController.createCategory)
router.get('/', (req: Request, res: Response, next: NextFunction) => {
    const accessToken = CookieUtils.getCookie(req, 'accessToken');
    
} ,CategoryController.getAllCategories)
router.delete('/:id', CategoryController.deleteCategory)


export const CategoryRoutes = router