import express from "express"
import cookieParser from "cookie-parser"
import { authRouter } from "./routes/authRoute"
import { dataRouter } from "./routes/dataRoute"
import { txnRouter } from "./routes/txnRoute"
import { authMiddleware } from "./middlewares/middleware"

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)
app.use('/data', authMiddleware, dataRouter)
app.use('/txn', authMiddleware, txnRouter)

const port = process.env.PORT || 8080

app.listen(port, () => {
    console.log(`Server is running in port ${port}`)
})