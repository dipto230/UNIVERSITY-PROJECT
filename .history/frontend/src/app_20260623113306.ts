import express, { Application, NextFunction, Request, Response } from 'express';


import { IndexRoutes } from './app/routes';
const app: Application = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.log(err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  })
})

export default app;