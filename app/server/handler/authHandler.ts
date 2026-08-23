import Express  from "express"
import { prisma } from "../db/connection"
import jwt from "jsonwebtoken"
import nacl from "tweetnacl"
import bs58 from "bs58"

export const generateNonce = async (req :Express.Request, res: Express.Response) => {
    try {
        let newnonce = ""
        while (true) {
            newnonce = crypto.randomUUID()
            const findNonce = await prisma.nonce.findFirst({
                where: {
                    nonce: newnonce
                }
            })
            if (!findNonce) break
        }
        await prisma.nonce.create({
            data: {
                nonce: newnonce
            }
        })
        return res.status(200).json({
            msg: "Nonce generated successfully",
            data: {
                newnonce
            }
        })
    } catch(e) {
        return res.status(400).json({
            msg: "Error while generatiing nonce",
            error: e
        })
    }
}

export const signup = async (req :Express.Request, res: Express.Response) => {
    const { nonce, name, email, password, pubkey, txnSig } = req.body
    if (!name || !email || !password) {
        return res.status(400).json({
            msg: "Enter valid field"
        })
    }
    const hashedPassword = await Bun.password.hash(password)
    try {
        const foundUser = await prisma.user.findUnique({
            where: {
                email
            }
        })
        if (foundUser) return res.status(400).json({
            msg: "User already present"
        })
        const message = JSON.stringify({
            nonce,
            name,
            email,
            password
        })
        if (!verifyTxnSignature(txnSig, pubkey, message)) {
            return res.status(200).json({
                msg: "Unauthorized request"
            })
        }
        await prisma.user.create({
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
    } catch(e) {
        return res.status(400).json({
            msg: "Error while creating ",
            error: e
        })
    }
}

export const signin = async (req :Express.Request, res: Express.Response) => {
    const { email, password } = req.body
    if (!email || !password) return res.status(200).json({
        msg: "You have a missing field"
    })
    try {   
        const user = await prisma.user.findFirst({
            where: {
                email: email
            }
        })
        if (!user) return res.status(200).json({
            msg: "No user found"
        })
        const verifyPassword = await Bun.password.verify(password, user.password)
        if (!verifyPassword) return res.status(200).json({
            msg: "Incorrect password"
        })
        const token = jwt.sign(
            { user_id: user.id },
            process.env["JWT_SECRET"] || "default_secret",
            { expiresIn: '24h' }
        )
        res.cookie('jwt', token, {
            httpOnly: true,
            sameSite: 'none',
            secure: true,
            maxAge: 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            message: "Login successful",
            userId: user?.id
        })
    } catch(e) {
        return res.status(400).json({
            msg: "Error while fetching db"
        })
    }
}

const verifyTxnSignature = (txnSig: string, pubkey: string, message: string): boolean => {
    try {
        const messageByteArray = new TextEncoder().encode(message)
        const txnSigByteArray = new TextEncoder().encode(txnSig)
        const pubKeyByteArray = new TextEncoder().encode(pubkey)

        return nacl.sign.detached.verify(
            messageByteArray,
            txnSigByteArray,
            pubKeyByteArray
        )
    } catch {
        return false
    }
}