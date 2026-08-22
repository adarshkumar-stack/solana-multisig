"use client"

import { motion } from "motion/react"
import { MdDarkMode, MdLightMode } from "react-icons/md"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export const Toggle = () => {
    const { setTheme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <button type="button" className="opacity-0">Toggle Theme</button>
    }
    return (
        <div className="fixed z-10 top-2 right-2 flex-col w-fit rounded-full p-1 bg-[#142948]/30 dark:bg-[#4b4c4e]/60 shadow-[0_0_3px_rgba(0,0,0,0.3)]">
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setTheme("light")}
                    aria-label="Light mode"
                    className="relative z-10 flex size-6 items-center justify-center rounded-full"
                >
                    <MdLightMode className="text-neutral-500"/>
                </button>

                {resolvedTheme === "light" && (
                    <motion.span
                        layoutId="theme-toggle"
                        className="absolute inset-0 z-0 rounded-full bg-neutral-800"
                    />
                )}
            </div>

            <div className="relative">
                <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    aria-label="Dark mode"
                    className="relative z-10 flex size-6 items-center justify-center rounded-full"
                >
                    <MdDarkMode className="text-neutral-500"/>
                </button>

                {resolvedTheme === "dark" && (
                    <motion.span
                        layoutId="theme-toggle"
                        className="absolute inset-0 z-0 rounded-full bg-neutral-300"
                    />
                )}
            </div>
        </div>
    )
}