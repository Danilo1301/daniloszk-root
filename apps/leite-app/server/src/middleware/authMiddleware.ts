import { Request, Response, NextFunction } from "express";
import { getAuthKey } from "..";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
)
{
    const authKey = req.cookies.leite_app_auth_key;

    if (!authKey)
    {
        return res.status(401).json(
        {
            success: false,
            message: "Missing auth key"
        });
    }

    if (authKey !== getAuthKey())
    {
        return res.status(403).json(
        {
            success: false,
            message: "Invalid auth key"
        });
    }

    next();
}