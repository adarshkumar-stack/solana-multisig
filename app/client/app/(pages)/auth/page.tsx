import { Toggle } from "@/components/themeToggle"
import { LoginForm } from "@/components/loginform"

export default function auth() {
    return (
        <div className="h-screen w-full dark:bg-black bg-neutral-50 flex items-center justify-center">
            <Toggle></Toggle>
            <LoginForm></LoginForm>
        </div>
    )
}