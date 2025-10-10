import { IconLayoutKanban, IconListDetails, IconChecklist, IconUsersGroup, IconUserCircle } from "@tabler/icons-react";

export const SIDEBAR_LINKS = [
    {
        label: "Backlog",
        href: "/backlog",
        icon: (
            <IconListDetails className="h-5 w-5 shrink-0 text-neutral-700" />
        ),
    },
    {
        label: "Projects",
        href: "/projects",
        icon: (
            <IconLayoutKanban className="h-5 w-5 shrink-0 text-neutral-700" />
        ),
    },
    {
        label: "Tasks",
        href: "/tasks",
        icon: (
            <IconChecklist className="h-5 w-5 shrink-0 text-neutral-700" />
        ),
    },
    {
        label: "Clients",
        href: "/clients",
        icon: (
            <IconUsersGroup className="h-5 w-5 shrink-0 text-neutral-700" />
        ),
    },
    {
        label: "Profile",
        href: "/profile",
        icon: (
            <IconUserCircle className="h-5 w-5 shrink-0 text-neutral-700" />
        ),
    },
];
