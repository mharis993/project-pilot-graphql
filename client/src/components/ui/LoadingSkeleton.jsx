import { motion } from "motion/react";

function LoadingSkeleton() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center px-6 py-20">
            {/* Animated gradient blobs (background) */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-teal-200 opacity-30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 opacity-30 rounded-full blur-3xl animate-pulse"></div>

            <div className="max-w-4xl w-full z-10 space-y-10">
                {/* Logo / Title shimmer */}
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-24 h-24 bg-gray-200 rounded-2xl animate-pulse" />
                    <div className="h-8 w-56 bg-gray-200 rounded-lg animate-pulse" />
                    <div className="h-4 w-80 bg-gray-200 rounded-lg animate-pulse" />
                </div>

                {/* Feature cards shimmer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center space-y-4"
                        >
                            <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse" />
                            <div className="h-4 w-24 bg-gray-200 rounded-lg animate-pulse" />
                            <div className="h-3 w-32 bg-gray-200 rounded-lg animate-pulse" />
                        </motion.div>
                    ))}
                </div>

                {/* CTA shimmer */}
                <div className="flex justify-center mt-12">
                    <div className="h-10 w-40 bg-gray-200 rounded-xl animate-pulse" />
                </div>
            </div>
        </div>
    );
}

export default LoadingSkeleton;
