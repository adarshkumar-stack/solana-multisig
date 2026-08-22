import { Router } from "express";
import { createMultisig, initTxn, signTxn } from "../handler/transactionHandler";

const txnRouter = Router()

txnRouter.post('/create', createMultisig)
txnRouter.post('/init', initTxn)
txnRouter.post('/sign', signTxn)

export { txnRouter }