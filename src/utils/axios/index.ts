import { getJwt } from "@/auth/utils/useJwt.js";
import axios from "axios";
import type { Request } from "../../types/axios.ts";

export const apiRequest = async <T, R>(request: Request<T>): Promise<R> => {
    const url = import.meta.env.VITE_API_URL + request.url;

    const jwt = getJwt();
    const headers: Record<string, string> = {
        "Content-Type": "application/json"
    };

    if (jwt) {
        headers["Authorization"] = `Bearer ${jwt}`;
    }

    const response = await axios<R>({
        method: request.method,
        url: url,
        data: request.data,
        headers: headers
    });

    if (response.status < 200 || response.status >= 300) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.data;
}