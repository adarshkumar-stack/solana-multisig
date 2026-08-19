import { Manrope } from "next/font/google"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Graphics } from "@/components/landingBackground"

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"]
})

export default function App() {
  return (
    <div className="w-full h-screen dark:bg-black bg-neutral-100 ">
      <Navbar></Navbar>
      <Hero></Hero>
    </div>
  )
}