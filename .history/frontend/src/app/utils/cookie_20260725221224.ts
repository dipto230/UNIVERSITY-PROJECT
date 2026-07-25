import { CookieOptions, Request, Response } from "express";

const setCookie = (res: Response, key: string, value:st options: CookieOptions) => {
    res.cookie(key, value, options)
}