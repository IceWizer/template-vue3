export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface Request<T> {
    url: string;
    method?: Method | 'GET';
    data?: T;
}