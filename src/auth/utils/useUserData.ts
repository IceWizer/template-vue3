import type { User } from "@/types/user";
import { getData, isJwtExpired } from "./useJwt";

const isUserLoggedIn = () => {
    const user = getUserData();

    return !!user && !isJwtExpired();
}

const getUserData = (isInRecursive: boolean = false): User|null => {
    const user = localStorage.getItem('user');
    if (user) {
        return JSON.parse(user);
    }
    if (!isInRecursive) {
        const data = getData();
        if (data) {
            setUserData(data);
        }
        return getUserData(true)
    }
    return null;
}

const setUserData = (user: User) => {
    localStorage.setItem('user', JSON.stringify(user));
}

const removeUserData = () => {
    localStorage.removeItem('user');
}

const isUserAdmin = () => {
    const user = getUserData();
    return user?.roles && user.roles.includes('ROLE_ADMIN');
}

export {
    getUserData,
    isUserAdmin,
    isUserLoggedIn,
    removeUserData,
    setUserData
};
