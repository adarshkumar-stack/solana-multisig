import { Router } from "express";
import { myMultisigs, myTransactions } from "../handler/dataHandler";

const dataRouter = Router()

dataRouter.post('/txns', myTransactions)
dataRouter.post('/signs', myMultisigs)

export { dataRouter }