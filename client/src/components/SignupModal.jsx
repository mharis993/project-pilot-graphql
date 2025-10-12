import { useMutation } from "@apollo/client/react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaTimes } from "react-icons/fa";
import userOneAvatar from "../assets/user1-avatar.png";
import userTwoAvatar from "../assets/user2-avatar.png";
import userThreeAvatar from "../assets/user3-avatar.png";
import userFourAvatar from "../assets/user4-avatar.png";
import userFiveAvatar from "../assets/user5-avatar.png";
import { ADD_USER } from "../mutations/userMutations";
import { toast } from "react-toastify";

const USER_AVATARS = [
    { avatarUrl: 'user1-avatar.png', avatar: userOneAvatar },
    { avatarUrl: 'user2-avatar.png', avatar: userTwoAvatar },
    { avatarUrl: 'user3-avatar.png', avatar: userThreeAvatar },
    { avatarUrl: 'user4-avatar.png', avatar: userFourAvatar },
    { avatarUrl: 'user5-avatar.png', avatar: userFiveAvatar },
];

const INITIAL_STATE = { name: '', email: '', password: '', confirmPassword: '', avatarUrl: USER_AVATARS[0].avatarUrl };

function SignupModal({ show, onClose, onOpenSignin }) {
    const [userData, setUserData] = useState(INITIAL_STATE);
    const [addUser] = useMutation(ADD_USER, {
        variables: {
            name: userData.name,
            email: userData.email,
            password: userData.password,
            avatarUrl: userData.avatarUrl,
        },
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUserData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSignup = async (event) => {
        event.preventDefault();
        const { name, email, password, confirmPassword, avatarUrl } = userData;
        // Check if required fields are filled
        if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim() || !avatarUrl.trim()) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (password.trim().length < 8) {
            toast.error("Password must be at least 8 characters long.");
            return;
        }

        // Check if passwords match
        if (password.trim() !== confirmPassword.trim()) {
            toast.error('Passwords do not match');
            return;
        }

        try {
            // Add user
            await addUser();
            // Show success message
            toast.success('User has been created successfully!');
            // Reset form
            setUserData(INITIAL_STATE);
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
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md p-8"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-all"
                        >
                            <FaTimes size={18} />
                        </button>

                        {/* Header */}
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800">Create an Account</h2>
                            <p className="text-gray-500 text-sm mt-1">
                                Join Project Pilot and start managing smarter
                            </p>
                        </div>

                        {/* Avatar Selection */}
                        <div className="flex justify-center gap-3 mb-6 flex-wrap">
                            {USER_AVATARS.map((data) => (
                                <div
                                    key={data.avatarUrl}
                                    onClick={() => setUserData({ ...userData, avatarUrl: data.avatarUrl })}
                                    className={`w-14 h-14 rounded-full border-4 cursor-pointer overflow-hidden transition-all duration-300 ${userData.avatarUrl === data.avatarUrl
                                        ? "border-teal-500 scale-105"
                                        : "border-transparent hover:scale-105"
                                        }`}
                                >
                                    <img
                                        src={data.avatar}
                                        alt={data.avatarUrl}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSignup} className="space-y-6">
                            {/* Name */}
                            <div className="relative">
                                <FaUser className="absolute top-3 left-3 text-teal-500" />
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={userData.name}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <FaEnvelope className="absolute top-3 left-3 text-teal-500" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={userData.email}
                                    onChange={handleChange}
                                    placeholder="Email Address"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Password */}
                            <div className="relative">
                                <FaLock className="absolute top-3 left-3 text-teal-500" />
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    min={8}
                                    value={userData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className="relative">
                                <FaLock className="absolute top-3 left-3 text-teal-500" />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    required
                                    min={8}
                                    value={userData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm Password"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Signup Button */}
                            <button
                                type="submit"
                                className="w-full mt-5 py-2.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300"
                            >
                                Sign Up
                            </button>
                        </form>

                        {/* Footer */}
                        <p className="text-center text-gray-500 text-sm mt-5">
                            Already have an account?{" "}
                            <button
                                onClick={() => {
                                    onClose();
                                    onOpenSignin();
                                }}
                                className="text-teal-600 hover:underline font-medium"
                            >
                                Sign In
                            </button>
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default SignupModal;
