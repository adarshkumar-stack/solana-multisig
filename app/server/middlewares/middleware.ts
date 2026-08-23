import Express from "express"
import jwt, { type JwtPayload } from "jsonwebtoken"

export interface AuthenticatedRequest extends Express.Request {
    userid?: number
}

export const authMiddleware = (req: AuthenticatedRequest, res: Express.Response, next: Express.NextFunction) => {
    const userid = getUserIdFromRequest(req)
    if (!userid) return res.status(400).json({
        msg: "Unauthorized request"
    })
    req.userid = userid
    next()
}

const getUserIdFromRequest = (req: Express.Request): number | null => {
    const token = req.cookies?.jwt
    if (!token) {
        return null
    }
    try {
        const decoded = jwt.verify(
            token,
            process.env["JWT_SECRET"] || "default_secret"
        ) as JwtPayload
        const parsedTokenUserId = Number(decoded.user_id)

        if (Number.isInteger(parsedTokenUserId) && parsedTokenUserId > 0) {
            return parsedTokenUserId
        }
    } catch {
        return null
    }
    return null
}