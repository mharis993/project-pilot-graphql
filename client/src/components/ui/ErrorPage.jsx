import { motion } from "motion/react";
import { IconAlertTriangle, IconReload } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";

function ErrorPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
            {/* Decorative background blobs */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-red-200 opacity-30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-300 opacity-30 rounded-full blur-3xl animate-pulse"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="z-10 flex flex-col items-center space-y-6"
            >
                {/* Error Icon */}
                <div className="bg-red-100 p-5 rounded-full shadow-inner">
                    <IconAlertTriangle className="text-red-500 h-10 w-10" />
                </div>

                {/* Error Heading */}
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                    Oops! Something went wrong 😕
                </h1>

                {/* Error Description */}
                <p className="text-gray-600 text-base sm:text-lg max-w-md">
                    We couldn't retrieve your data right now. It might be a temporary connection issue or server glitch.
                </p>

                {/* Retry Button */}
                <button
                    onClick={() => navigate(0)}
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
                >
                    <IconReload className="h-5 w-5" /> Try Again
                </button>

                {/* Optional Link */}
                <p className="text-gray-500 text-sm mt-4">
                    Still stuck?{" "}
                    <Link to="/" className="text-teal-600 font-medium hover:underline">
                        Go back home
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}

export default ErrorPage;
