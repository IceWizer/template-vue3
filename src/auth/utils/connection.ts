import { getData, removeJwt, setJwt } from "./useJwt";
import { removeUserData, setUserData } from "./useUserData";

export const login = (jwt: string): void => {
    setJwt(jwt);
    const data = getData();
    if (data) {
        setUserData(data);
    }
}

export const logout = (): void => {
    removeJwt();
    removeUserData();
}
