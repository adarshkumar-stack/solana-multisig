import { Router } from "express";
import { signin, signup } from "../handler/authHandler";

const authRouter = Router()

authRouter.post('/signup', signup)
authRouter.post('/signin', signin)

export { authRouter }