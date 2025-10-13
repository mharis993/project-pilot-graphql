import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock, FaMapMarkerAlt, FaBriefcase, FaGithub, FaImage, FaEdit } from "react-icons/fa";
import { toast } from "react-toastify";
import userOneAvatar from "../assets/user1-avatar.png";
import userTwoAvatar from "../assets/user2-avatar.png";
import userThreeAvatar from "../assets/user3-avatar.png";
import userFourAvatar from "../assets/user4-avatar.png";
import userFiveAvatar from "../assets/user5-avatar.png";
import defaultUserAvatar from "../assets/default-user-avatar.png";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_USER } from "../Queries/userQueries";
import { UPDATE_USER } from "../mutations/userMutations";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ErrorPage from "../components/ui/ErrorPage";

const USER_AVATARS = {
    'user1-avatar.png': userOneAvatar,
    'user2-avatar.png': userTwoAvatar,
    'user3-avatar.png': userThreeAvatar,
    'user4-avatar.png': userFourAvatar,
    'user5-avatar.png': userFiveAvatar,
};

function Profile() {
    const { currentUser, loginOrUpdateUser } = useContext(UserContext);
    const navigator = useNavigate();

    const { loading, error, data } = useQuery(GET_USER, { variables: { id: currentUser?.id } });
    const [userData, setUserData] = useState({});

    useEffect(() => {
        if (data) {
            setUserData(data.user);
        }
    }, [data]);

    const [updateUser] = useMutation(UPDATE_USER, {
        variables: {
            id: currentUser?.id,
            name: userData?.name,
            email: userData?.email,
            password: userData?.password,
            title: userData?.title,
            location: userData?.location,
            bio: userData?.bio,
            git: userData?.git,
            avatarUrl: userData?.avatarUrl
        },
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUserData((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (event) => {
        // Handle form submission
        event.preventDefault();

        // Check if required fields are filled
        if (!userData.name || !userData.email) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (userData.password.trim() && userData.password.trim().length < 6) {
            toast.error("Password must be at least 6 characters long.");
            return;
        }

        try {
            // Add user
            const response = await updateUser();
            // Set user in context
            loginOrUpdateUser(response.data.updateUser);
            // Show success message
            toast.success('User has been updated successfully!');
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    };

    // Check if user is logged in
    if (!currentUser) return navigator('/');

    if (loading) return <LoadingSkeleton />;

    if (error) return <ErrorPage />;

    return (
        <motion.div
            className="flex items-center justify-center p-6 mb-10 md:mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-100 p-8 relative overflow-hidden">
                {/* Subtle background accent */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-100 rounded-full blur-3xl opacity-50"></div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                    {/* Avatar Section */}
                    <div className="relative">
                        <img
                            src={USER_AVATARS[userData.avatarUrl] || defaultUserAvatar}
                            alt="Avatar"
                            className="w-28 h-28 rounded-full object-cover shadow-md border-4 border-white"
                        />
                        <label className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow hover:bg-gray-100 cursor-pointer transition-all">
                            <FaImage className="text-teal-500" />
                        </label>
                    </div>

                    {/* User Info */}
                    <div className="flex-1 text-center sm:text-left space-y-2">
                        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent tracking-tight drop-shadow-sm">
                            {userData.name}
                        </h2>

                        <p className="text-lg font-semibold text-gray-700 italic">
                            {userData.title || 'Title'}
                        </p>

                        <div className="inline-flex items-center gap-2 text-gray-600 text-sm bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-1.5 rounded-full mt-2 border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-4 h-4 text-teal-500"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 10.5c0 7.142-7.5 10.5-7.5 10.5S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                                />
                            </svg>
                            <span className="font-medium">
                                {userData.location || 'Location'}
                            </span>
                        </div>
                    </div>


                </div>

                {/* Divider */}
                <hr className="my-6 border-gray-200" />

                {/* Profile Form */}
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaUser className="text-teal-500" /> Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={userData.name}
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaEnvelope className="text-teal-500" /> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={userData.email}
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaLock className="text-teal-500" /> Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>

                        {/* Title */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaBriefcase className="text-teal-500" /> Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={userData.title || ''}
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>

                        {/* Location */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaMapMarkerAlt className="text-teal-500" /> Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={userData.location || ''}
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>

                        {/* GitHub */}
                        <div className="flex flex-col">
                            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                <FaGithub className="text-teal-500" /> GitHub
                            </label>
                            <input
                                type="text"
                                name="git"
                                value={userData.git || ''}
                                onChange={handleChange}
                                className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Bio */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">Bio</label>
                        <textarea
                            name="bio"
                            value={userData.bio || ''}
                            onChange={handleChange}
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:border-teal-400 outline-none transition-all resize-none"
                        />
                    </div>

                    <div className="flex justify-end mt-4">
                        <button
                            type="submit"
                            className="px-4 py-2.5 sm:px-6 sm:py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg sm:rounded-xl shadow-md hover:scale-[1.02] hover:opacity-90 transition-all flex items-center gap-2 text-sm sm:text-base"
                        >
                            <FaEdit /> Update Profile
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
}

export default Profile;
