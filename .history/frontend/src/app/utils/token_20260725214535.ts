import { JwtPayload } from "jsonwebtoken";
import { jwtUtils } from "./jwt";



const getAccessToken = (payload: JwtPayload) => {
    const accessToken = jwtUtils.createToken(payload, secret, { expiresIn })
}