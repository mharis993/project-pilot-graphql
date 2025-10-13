import { useMutation } from "@apollo/client/react";
import { motion, AnimatePresence } from "framer-motion";
import { useContext, useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { LOGIN_USER } from "../mutations/userMutations";
import { toast } from "react-toastify";
import { UserContext } from "../context/userContext";

function SigninModal({ show, onClose, onOpenSignup }) {
    const { loginOrUpdateUser } = useContext(UserContext);
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loginUser] = useMutation(LOGIN_USER, {
        variables: {
            email: formData.email,
            password: formData.password,
        },
    });

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Check if required fields are filled
        if (!formData.email.trim() || !formData.password.trim()) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            // login user
            const response = await loginUser();
            // Show success message
            toast.success('User has been logged in successfully!');
            // Set user in context
            loginOrUpdateUser(response.data.login);
            // Reset form
            setFormData({ email: "", password: "" });
            // Close modal
            onClose();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 relative overflow-hidden border border-gray-100"
                        initial={{ scale: 0.9, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        {/* Decorative accent instead of gradient */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-100 rounded-full blur-3xl opacity-50"></div>

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-all"
                        >
                            ✕
                        </button>

                        {/* Header */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 text-left">
                                Welcome Back 👋
                            </h2>
                            <p className="text-sm text-gray-500 mt-2 text-left">
                                Sign in to continue to{" "}
                                <span className="font-semibold text-teal-600">
                                    Project Pilot
                                </span>
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="flex flex-col text-left">
                                <label className="text-md font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus-within:border-teal-400 transition-all">
                                    <FaEnvelope className="text-teal-500" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email"
                                        className="bg-transparent outline-none flex-1 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col text-left">
                                <label className="text-md font-medium text-gray-700 mb-1">
                                    Password
                                </label>
                                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus-within:border-teal-400 transition-all">
                                    <FaLock className="text-teal-500" />
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your password"
                                        className="bg-transparent outline-none flex-1 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="mt-5 text-lg w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold hover:opacity-90 hover:scale-[1.01] shadow-md transition-all duration-300"
                            >
                                Sign In
                            </button>
                        </form>

                        {/* Footer */}
                        <div className="text-center mt-6 text-sm text-gray-500">
                            Don't have an account?{" "}
                            <button
                                onClick={() => {
                                    onClose();
                                    onOpenSignup();
                                }}
                                className="text-teal-600 hover:underline font-medium"
                            >
                                Sign Up
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default SigninModal;
