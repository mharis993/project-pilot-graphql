import { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "./ui/Sidebar";
import { twMerge } from "tailwind-merge";
import { SIDEBAR_LINKS } from "../utils/data";
import projectLogo from '../assets/project-logo.png';
import UserInfo from "./UserInfo.jsx";

export default function Main({ children }) {
    const [open, setOpen] = useState(false);

    return (
        <div
            className={twMerge(
                "mx-auto flex w-full flex-1 flex-col overflow-hidden rounded-md border md:flex-row",
                "h-screen"
            )}>
            <Sidebar open={open} setOpen={setOpen} animate={false}>
                <SidebarBody className="justify-between gap-10 bg-gray-100">
                    <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
                        <div className="flex items-center space-x-3">
                            {/* Logo */}
                            <img
                                src={projectLogo}
                                alt="Project Pilot logo"
                                className="w-14 h-14 rounded-3xl object-contain"
                            />

                            {/* Text */}
                            <div className="flex flex-col leading-tight">
                                <h1 className="text-xl font-semibold text-neutral-700 tracking-tight">
                                    Project Pilot
                                </h1>
                                <p className="text-sm text-gray-400 italic">Project Management</p>
                            </div>
                        </div>
                        <div className="mt-8 flex flex-col gap-2">
                            {SIDEBAR_LINKS.map((link, idx) => (
                                <SidebarLink key={idx} link={link} />
                            ))}
                        </div>
                    </div>

                    <UserInfo />
                    {/* <div>
                        <SidebarLink
                            link={{
                                label: user?.name || "User",
                                icon: (
                                    <img
                                        src={USER_AVATARS[user?.avatarUrl] || userLogo}
                                        alt="Avatar"
                                        className="h-9 w-9 shrink-0 rounded-full"
                                    />
                                )
                            }} />
                    </div> */}
                </SidebarBody>
            </Sidebar>
            {children}
        </div>
    );
}
