interface RouteMeta {
    requiresAuth: boolean;
    redirectIfLoggedIn: boolean;
    onlyAdmin: boolean;
    layout: 'DEFAULT_LAYOUT' | 'FULL_LAYOUT' | 'BODY_ONLY_LAYOUT';
}

declare module 'vue-router/auto/routes' {
    export interface RouteRecordInfo {
        meta: RouteMeta;
    }
}