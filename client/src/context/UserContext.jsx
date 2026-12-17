import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export function UserProvidder(props) {
    const [currentUser, setCurrentUser] = useState({});

    const handleUpdateUser = (user) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setCurrentUser({});
    };

    return (
        <UserContext.Provider value={{ currentUser, handleUpdateUser, handleLogout }}>
            {props.children}
        </UserContext.Provider>
    );
};

export function useUserContext() {
    return useContext(UserContext);
};