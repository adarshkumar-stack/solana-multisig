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
        <div className="flex rounded-full border border-neutral-800 p-1 dark:border-neutral-200">
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setTheme("light")}
                    aria-label="Light mode"
                    className="relative z-10 flex size-6 items-center justify-center rounded-full"
                >
                    <MdLightMode />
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
                    <MdDarkMode />
                </button>

                {resolvedTheme === "dark" && (
                    <motion.span
                        layoutId="theme-toggle"
                        className="absolute inset-0 z-0 rounded-full bg-neutral-100"
                    />
                )}
            </div>
        </div>
    )
}