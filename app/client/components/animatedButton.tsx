"use client"

import { motion } from "motion/react"
import { MdArrowForward } from "react-icons/md"

export const AnimatedButton = () => {
    return (
        <motion.button 
            whileHover={{
                repeatDur: 0
            }}
            className="rounded-full p-[1px] m-14 bg-linear-to-br from-yellow-500 hover:from-cyan-400  to-cyan-400 hover:to-yellow-500">
            <div className="px-4 py-2 rounded-full dark:bg-black bg-neutral-100 text-yellow-600 flex items-center justify-center gap-2  cursor-pointer  group">
                <span className=" text-sm">
                    <p className="bg-clip-text bg-linear-to-tr from-cyan-400 group-hover:from-cyan-300 to-yellow-500 group-hover:to-yellow-300 text-transparent">Get Started</p>
                </span>
                <MdArrowForward className="size-4 group-hover:translate-x-1 transition-all duration-150 "></MdArrowForward>
            </div>
        </motion.button>
    )
}