import Express  from "express"

export const signup = (req :Express.Request, res: Express.Response) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return res.json({
            msg: "Enter valid field",
            error: ""
        })
    }
    const hashedPassword = Bun.hash(password)
    
}

export const signin = (req :Express.Request, res: Express.Response) => {

}