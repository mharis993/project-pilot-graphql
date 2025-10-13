import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SigninModal from "../components/SigninModal";
import SignupModal from "../components/SignupModal";
import { useContext, useState } from "react";
import { UserContext } from "../context/userContext";
import { FaTasks, FaUsers, FaFolderOpen } from "react-icons/fa";

function Home() {
    const [showSignin, setShowSignin] = useState(false);
    const [showSignup, setShowSignup] = useState(false);

    const { currentUser } = useContext(UserContext);
    const isSignedIn = currentUser?.id;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center px-6 py-14 text-center relative">
            <div className="absolute top-0 left-0 w-72 h-72 bg-teal-200 opacity-30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200 opacity-30 rounded-full blur-3xl animate-pulse"></div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto z-10"
            >
                {isSignedIn ? (
                    <div className="flex flex-col items-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-2">
                            Welcome back,{" "}
                            <span className="text-teal-600 font-bold">{currentUser?.name}</span> 👋
                        </h2>
                        <p className="text-gray-500 text-sm sm:text-base">
                            Let's continue building something amazing today.
                        </p>
                    </div>
                ) : (
                    <>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 leading-tight mb-4">
                            Project Pilot
                        </h1>
                        <section className="mt-16 space-y-20 z-10 w-full max-w-5xl">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
                                    <div className="flex justify-center mb-3">
                                        <span className="bg-gradient-to-r from-teal-500 to-blue-500 text-white p-3 rounded-full">
                                            💡
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Plan Efficiently</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Set project goals, milestones, and priorities that keep your team aligned and focused.
                                    </p>
                                </div>

                                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
                                    <div className="flex justify-center mb-3">
                                        <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 text-white p-3 rounded-full">
                                            ⚙️
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Collaborate Smartly</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Assign tasks, communicate instantly, and track updates — all in one workspace.
                                    </p>
                                </div>

                                <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-lg transition-all">
                                    <div className="flex justify-center mb-3">
                                        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full">
                                            📈
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Stay on Track</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Get real-time insights on productivity, timelines, and team performance.
                                    </p>
                                </div>
                            </div>

                            <div className="text-center">
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
                                    How Project Pilot Works 🚀
                                </h2>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                    <div className="p-4 rounded-xl bg-white/60 shadow-md hover:shadow-lg transition-all max-w-xs">
                                        <h4 className="font-semibold text-gray-700 mb-1">1. Create your account</h4>
                                        <p className="text-sm text-gray-500">Sign up in seconds to start managing projects.</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-white/60 shadow-md hover:shadow-lg transition-all max-w-xs">
                                        <h4 className="font-semibold text-gray-700 mb-1">2. Add projects & team</h4>
                                        <p className="text-sm text-gray-500">Invite teammates and set up your workspace.</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-white/60 shadow-md hover:shadow-lg transition-all max-w-xs">
                                        <h4 className="font-semibold text-gray-700 mb-1">3. Track & deliver</h4>
                                        <p className="text-sm text-gray-500">Monitor progress and complete tasks on time.</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {isSignedIn ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center transition-all duration-300"
                            >
                                <FaFolderOpen className="text-blue-500 text-3xl mb-3" />
                                <p className="text-gray-800 text-lg font-semibold">Project Boards</p>
                                <span className="text-gray-500 text-sm text-center">
                                    Organize, track, and manage your projects seamlessly.
                                </span>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center transition-all duration-300"
                            >
                                <FaTasks className="text-teal-500 text-3xl mb-3" />
                                <p className="text-gray-800 text-lg font-semibold">Task Management</p>
                                <span className="text-gray-500 text-sm text-center">
                                    Create, assign, and monitor progress in real-time.
                                </span>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center transition-all duration-300"
                            >
                                <FaUsers className="text-indigo-500 text-3xl mb-3" />
                                <p className="text-gray-800 text-lg font-semibold">Team Collaboration</p>
                                <span className="text-gray-500 text-sm text-center">
                                    Work together, share updates, and stay aligned.
                                </span>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center transition-all duration-300"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-8 w-8 text-purple-500 mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M11 11V3a1 1 0 012 0v8m-7 4a9 9 0 1118 0A9 9 0 016 15zm6-7a3 3 0 100 6 3 3 0 000-6z"
                                    />
                                </svg>
                                <p className="text-gray-800 text-lg font-semibold">Analytics & Insights</p>
                                <span className="text-gray-500 text-sm text-center">
                                    Get a clear view of performance and productivity.
                                </span>
                            </motion.div>
                        </div>

                        <Link
                            to="/projects"
                            className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold text-lg hover:scale-105 shadow-lg transition-all duration-300"
                        >
                            Explore Your Boards
                        </Link>
                    </>
                ) : (
                    <div className="text-center mt-12">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                            Start organizing your work smarter today 💼
                        </h2>
                        <div className="flex items-center justify-center gap-4">

                            <button
                                onClick={() => setShowSignup(true)}
                                className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-xl font-semibold hover:opacity-90 hover:scale-[1.02] transition-all duration-300 shadow-md"
                            >
                                Get Started
                            </button>
                            <button
                                onClick={() => setShowSignin(true)}
                                className="px-8 py-3 rounded-xl font-semibold border border-teal-400 text-teal-600 hover:bg-teal-50 hover:opacity-90 hover:scale-[1.03] transition-all duration-300 shadow-md"
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>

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
