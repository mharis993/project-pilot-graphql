import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import projectLogo from '../assets/project-logo.png';
import SigninModal from "../components/SigninModal";
import SignupModal from "../components/SignupModal";
import { useState } from "react";

function Home({ user }) {
    const [showSignin, setShowSignin] = useState(false);
    const [showSignup, setShowSignup] = useState(false);
    const isSignedIn = !!user;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center px-6 py-16 text-center relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-teal-200 opacity-30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 opacity-30 rounded-full blur-3xl animate-pulse"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-3xl mx-auto z-10"
            >
                {/* Logo / Icon */}
                {isSignedIn ? (
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-2">
                        Hi, <span className="text-teal-600">{user}</span> 👋
                    </h2>
                ) : (

                    <div className="flex justify-center mb-6">
                        <div className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg">
                            <img
                                src={projectLogo}
                                alt="Project Pilot logo"
                                className="rounded-2xl"
                            />
                        </div>
                    </div>
                )}

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 leading-tight mb-4">
                    Project Pilot
                </h1>

                {/* Vision */}
                <p className="text-gray-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
                    A smart, intuitive project management tool built to help teams stay organized, 
                    collaborate effortlessly, and deliver results on time. 
                    Manage boards, clients, and tasks — all in one place.
                </p>

                {/* Buttons */}
                {!isSignedIn ? (
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => setShowSignup(true)}
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold hover:opacity-90 hover:scale-[1.02] shadow-md hover:shadow-lg transition-all duration-300"
                        >
                            Get Started
                        </button>

                        <button
                            onClick={() => setShowSignin(true)}
                            className="px-8 py-3 rounded-xl border border-teal-400 text-teal-600 font-semibold hover:bg-teal-50 hover:scale-[1.02] transition-all duration-300"
                        >
                            Sign In
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/projects"
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold hover:opacity-90 shadow-md transition-all"
                        >
                            Explore Boards
                        </Link>
                    </div>
                )}
            </motion.div>

            {/* Footer */}
            <footer className="absolute bottom-4 text-gray-400 text-sm">
                © {new Date().getFullYear()} Project Pilot. Built for progress
            </footer>

            {!isSignedIn && (
                <>
                    <SigninModal
                        show={showSignin}
                        onClose={() => setShowSignin(false)}
                        onOpenSignup={() => setShowSignup(true)}
                    />
                    <SignupModal
                        show={showSignup}
                        onClose={() => setShowSignup(false)}
                        onOpenSignin={() => setShowSignin(true)}
                    />
                </>
            )}
        </div>
    );
}

export default Home;