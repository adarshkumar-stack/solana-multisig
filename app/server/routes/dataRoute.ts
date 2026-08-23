import { Router } from "express";
import { myMultisigs, myTransactions } from "../handler/dataHandler";
import { type AuthenticatedRequest } from "../middlewares/middleware";

const dataRouter = Router()

dataRouter.get('/txns', myTransactions)
dataRouter.get('/signs', myMultisigs)

export { dataRouter }
