import { CookieOptions, Request, Response } from "express";

const setCookie = (res: Response, key: string, options: CookieOptions) => {
    res.cookie(name, val, options)
}