'use client'
import { CredentialResponse, GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google"
import axios from "axios"
import { useRouter } from "next/navigation"

interface GoogleAuthButtonProps {
    width: string | number | undefined,
    shape: "pill" |  "rectangular" | "circle" | "square" | undefined,
    logo_alignment: "center" | "left" | undefined,
}

export default function GoogleAuthButton({ width, shape, logo_alignment}: GoogleAuthButtonProps) {
    const router = useRouter()

    const GoogleAuthSuccessHandler = async function(cred: CredentialResponse) {
        const authToken = cred.credential
        console.log(authToken)
        const response = await axios.post("http://localhost:3000/api/v1/user/auth", {
            token: authToken
        })
        console.log(response.data.data.id)
        router.push(`http://localhost:3000/user/dashboard/${response.data.data.id}`)
    }

    return (
        <div className="flex justify-center m-8">
            <GoogleOAuthProvider clientId={process.env["NEXT_PUBLIC_GOOGLE_CLIENT_ID"] as string}>
                <GoogleLogin onSuccess={GoogleAuthSuccessHandler} width={width} shape={shape} logo_alignment={logo_alignment}></GoogleLogin>
            </GoogleOAuthProvider>
        </div>
    )
}