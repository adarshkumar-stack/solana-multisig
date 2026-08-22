import Express  from "express"
import { prisma } from "../db/connection"

export const signup = async (req :Express.Request, res: Express.Response) => {
    const { name, email, password, pubkey } = req.body
    if (!name || !email || !password) {
        return res.status(400).json({
            msg: "Enter valid field"
        })
    }
    const hashedPassword = Bun.hash(password).toString()
    const foundUser = await prisma.user.findUnique({
        where: {
            email
        }
    })
    if (foundUser) return res.status(400).json({
        msg: "User already present"
    })
    const newUser = await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: hashedPassword,
            pubkey: pubkey
        }
    })
    return res.status(200).json({
        msg: "User created successfully"
    })
}

export const signin = (req :Express.Request, res: Express.Response) => {
    const { email, password } = req.body
    
}