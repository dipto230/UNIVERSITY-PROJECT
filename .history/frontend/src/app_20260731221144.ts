import express, { Application,  Request, Response } from 'express';


import { IndexRoutes } from './app/routes';
import { globalErrorHandler } from './app/middleware/globalErrorHandler';
import { notFound } from './app/middleware/notFound';
import cookieParser from 'cookie-parser';
const app: Application = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", IndexRoutes)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello, World!');
}
);


// app.get('/', async (req: Request, res: Response) => {
//     const category = await prisma.category.create({
//         data: {
//             name: 'Motherboard',
//             description: 'A computer motherboard'
//         }
//     })
//     res.status(201).json({
//         success: true,
//         message: 'Category created successfully',
//         data: category
//     })
// })


app.use(globalErrorHandler)
app.use(notFound)

export default app;