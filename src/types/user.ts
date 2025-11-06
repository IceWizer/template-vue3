export interface User {
    id: number;
    name: string;
    email: string;
    roles: string[];
    exp: number;
    iat: number;
}