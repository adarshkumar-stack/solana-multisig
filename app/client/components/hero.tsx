import { Manrope } from "next/font/google";
import { AnimatedButton } from "./animatedButton";

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"]
})

export const Hero = () => {
    return (
        <div className="w-fit mx-auto mt-40 flex flex-col items-center justify-center">
            <h1 className={`${manrope.className} text-4xl dark:text-neutral-200 text-neutral-800 max-w-xl text-center`}>
                Transfer  cryptos  without  any  hastle
            </h1> 
            <p  className="mt-5 leading-5 max-w-150 text-center text-neutral-600">
                Secure Solana transactions with threshold-based approvals designed for teams, protocols, and organizations.
            </p>
            <div className="flex justify-between">
                <AnimatedButton></AnimatedButton>
            </div>
        </div>

    )
}