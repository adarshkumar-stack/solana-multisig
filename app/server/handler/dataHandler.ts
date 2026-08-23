import Express from "express"
import jwt from "jsonwebtoken"
import type { JwtPayload } from "jsonwebtoken"
import { prisma } from "../db/connection"
import { type AuthenticatedRequest } from "../middlewares/middleware"


const userSelect = {
    id: true,
    name: true,
    email: true,
    pubkey: true
}

export const myMultisigs = async (req: AuthenticatedRequest, res: Express.Response) => {
    const userId = req.userid
    try {
        const multisigs = await prisma.multisig.findMany({
            where: {
                OR: [
                    { created_by_id: userId },
                    {
                        signers: {
                            some: {
                                id: userId
                            }
                        }
                    }
                ]
            },
            include: {
                created_by: {
                    select: userSelect
                },
                signers: {
                    select: userSelect
                },
                transactions: {
                    orderBy: {
                        txn_time: "desc"
                    },
                    include: {
                        initiated_by: {
                            select: userSelect
                        },
                        signers: {
                            select: userSelect
                        }
                    }
                }
            },
            orderBy: {
                created_at: "desc"
            }
        })

        return res.status(200).json({
            msg: "Multisigs fetched successfully",
            data: {
                multisigs
            }
        })
    } catch (e) {
        return res.status(400).json({
            msg: "Error while fetching multisigs",
            error: e
        })
    }
}

export const myTransactions = async (req: AuthenticatedRequest, res: Express.Response) => {
    const userId = req.userid

    try {
        const transactions = await prisma.transaction.findMany({
            where: {
                OR: [
                    { initiated_by_id: userId },
                    {
                        signers: {
                            some: {
                                id: userId
                            }
                        }
                    },
                    {
                        multisig: {
                            created_by_id: userId
                        }
                    },
                    {
                        multisig: {
                            signers: {
                                some: {
                                    id: userId
                                }
                            }
                        }
                    }
                ]
            },
            include: {
                initiated_by: {
                    select: userSelect
                },
                signers: {
                    select: userSelect
                },
                multisig: {
                    include: {
                        created_by: {
                            select: userSelect
                        },
                        signers: {
                            select: userSelect
                        }
                    }
                }
            },
            orderBy: {
                txn_time: "desc"
            }
        })

        return res.status(200).json({
            msg: "Transactions fetched successfully",
            data: {
                transactions
            }
        })
    } catch (e) {
        return res.status(400).json({
            msg: "Error while fetching transactions",
            error: e
        })
    }
}
