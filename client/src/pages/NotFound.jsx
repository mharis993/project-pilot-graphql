import { FaExclamationTriangle } from "react-icons/fa";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-white via-gray-50 to-gray-100 text-center px-6">
            <FaExclamationTriangle
                className="text-red-500 mb-4 animate-bounce"
                size={70}
            />
            <h1 className="text-7xl font-extrabold text-gray-800 mb-2">404</h1>
            <p className="text-gray-600 text-lg mb-6 max-w-md">
                Oops! The page you’re looking for doesn’t exist, was moved, or is temporarily unavailable.
            </p>
            <Link
                to="/"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105"
            >
                Go Back Home
            </Link>
        </div>
    );
}

export default NotFound;
