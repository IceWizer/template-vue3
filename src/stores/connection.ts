import { login, logout } from "@/auth/utils";
import type { Request } from "@/types/axios";
import type { LoginRequest, LoginResponse } from "@/types/stores/connection";
import { apiRequest } from "@/utils/axios";
import { defineStore } from "pinia";

export const useConnectionStore = defineStore(
    "connection",
    {
        actions: {
            async login(email: string, password: string): Promise<boolean> {
                const request: Request<LoginRequest> = {
                    url: "auth/login",
                    data: {
                        email: email,
                        password: password
                    },
                    method: "POST"
                };

                const response: LoginResponse = await apiRequest<LoginRequest, LoginResponse>(request);

                if (response.token) {
                    login(response.token);
                    return true;
                }

                return false;
            },
            async logout(): Promise<void> {
                logout();
            }
        }
    }
);