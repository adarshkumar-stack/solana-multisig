"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export const LoginForm = () => {
    const [isLogin, setIsLogin] = useState(true)

    return (
        <div className="w-80 p-4 bg-neutral-100/80 dark:bg-neutral-900/80 backdrop-blur-md rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl transition-all">
            <div className="relative flex p-1 bg-neutral-200 dark:bg-neutral-800 rounded-2xl mb-6">
                <motion.div
                    className="absolute top-1 bottom-1 bg-neutral-900 dark:bg-neutral-100 rounded-xl"
                    initial={false}
                    animate={{
                        left: isLogin ? "4px" : "calc(50% + 2px)",
                        width: "calc(50% - 6px)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />

                <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className={`relative z-10 w-1/2 py-4 text-xs font-semibold rounded-xl transition-colors duration-200 ${
                        isLogin
                        ? "text-neutral-100 dark:text-neutral-900"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
                    }`}
                    >
                    Login
                </button>
                <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className={`relative z-10 w-1/2 py-4 text-xs font-semibold rounded-xl transition-colors duration-200 ${
                        !isLogin
                        ? "text-neutral-100 dark:text-neutral-900"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
                    }`}
                    >
                    Sign Up
                </button>
            </div>
            <motion.form layout className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <AnimatePresence mode="popLayout" initial={false}>
                    {!isLogin && (
                        <motion.div
                        key="name-field"
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        >
                        <NameInput />
                        </motion.div>
                    )}
                </AnimatePresence>
                <EmailInput />
                <PasswordInput />
                <motion.button
                    layout
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-2 py-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-neutral-100 dark:text-neutral-900 text-sm font-medium rounded-xl transition-colors shadow-md cursor-pointer"
                    >
                    {isLogin ? "Log In" : "Create Account"}
                </motion.button>
            </motion.form>
        </div>
)}

const NameInput = () => {
    return (
        <div className="space-y-1">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Name
        </label>
        <input
            type="text"
            placeholder="John Doe"
            className="w-full px-3 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-[1px] focus:ring-neutral-200 dark:focus:ring-neutral-600 transition-all"
        />
        </div>
    )}

const EmailInput = () => {
    return (
        <div className="space-y-1">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Email
        </label>
        <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-3 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-[1px] focus:ring-neutral-200 dark:focus:ring-neutral-600 transition-all"
        />
        </div>
    )}

const PasswordInput = () => {
    return (
        <div className="space-y-1">
        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Password
        </label>
        <input
            type="password"
            placeholder="••••••••"
            className="w-full px-3 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-[1px] focus:ring-neutral-200 dark:focus:ring-neutral-600 transition-all"
        />
        </div>
    )}