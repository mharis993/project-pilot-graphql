import userLogo from '../assets/default-user-avatar.png';
import { useContext, useState } from "react";
import { SidebarLink } from './ui/Sidebar.jsx';
import userOneAvatar from "../assets/user1-avatar.png";
import userTwoAvatar from "../assets/user2-avatar.png";
import userThreeAvatar from "../assets/user3-avatar.png";
import userFourAvatar from "../assets/user4-avatar.png";
import userFiveAvatar from "../assets/user5-avatar.png";
import { UserContext } from "../context/userContext.js";
import { LogOut } from "lucide-react";
import { useMutation } from '@apollo/client/react';
import { LOGOUT_USER } from '../mutations/userMutations.js';
import { useNavigate } from 'react-router-dom';

const USER_AVATARS = {
    'user1-avatar.png': userOneAvatar,
    'user2-avatar.png': userTwoAvatar,
    'user3-avatar.png': userThreeAvatar,
    'user4-avatar.png': userFourAvatar,
    'user5-avatar.png': userFiveAvatar,
};

function UserInfo() {
    const { currentUser, logoutUser } = useContext(UserContext);
    const [hovered, setHovered] = useState(false);
    const navigator = useNavigate();

    const [logout] = useMutation(LOGOUT_USER, {
        onCompleted: () => {
            // Reset the user context
            logoutUser(null);
            // Redirect to the login page
            navigator('/');
        },
    });

    const handleLogout = () => {
        logout();
    }

    return (
        <div
            className="relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <SidebarLink
                link={{
                    label: currentUser?.name || "User",
                    icon: (
                        <img
                            src={USER_AVATARS[currentUser?.avatarUrl] || userLogo}
                            alt="Avatar"
                            className="h-9 w-9 shrink-0 rounded-full"
                        />
                    )
                }}
            />

            {/* Hover Modal ABOVE */}
            {currentUser?.name && hovered && (
                <div className="absolute bottom-[90%] left-1/2 -translate-x-1/2 z-50 bg-white shadow-xl border rounded-xl p-4 w-56 animate-fadeIn">
                    <div className="flex flex-col items-center text-center mb-3">
                        <img
                            src={USER_AVATARS[currentUser?.avatarUrl] || userLogo}
                            alt="Avatar"
                            className="w-12 h-12 rounded-full border border-gray-200 mb-2 object-cover"
                        />
                        <p className="text-base font-semibold text-gray-900">{currentUser?.name}</p>
                        <p className="text-sm text-gray-500">{currentUser?.email}</p>
                        <p className="text-xs text-gray-400 italic">{currentUser?.title || "Member"}</p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center justify-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-all"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            )}
        </div>
    )
}

export default UserInfo