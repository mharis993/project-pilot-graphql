import { createContext, useEffect, useState } from "react";

export const UserContext = createContext({
    currentUser: null,
    loginOrUpdateUser: () => { },
    logoutUser: () => { },
});

export const UserContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        // Get user from local storage
        const user = localStorage.getItem('user');
        // Set user in context
        if (user) {
            setCurrentUser(JSON.parse(user));
        }
    }, []);

    const loginOrUpdateUser = (user) => {
        // Set user in context
        setCurrentUser(user);
        // Set user in local storage
        localStorage.setItem('user', JSON.stringify(user));
    };

    const logoutUser = () => {
        // Set user in context
        setCurrentUser(null);
        // Remove user from local storage
        localStorage.removeItem('user');
    };

    return (
        <UserContext.Provider value={{ currentUser, loginOrUpdateUser, logoutUser }}>
            {children}
        </UserContext.Provider>
    );
};
