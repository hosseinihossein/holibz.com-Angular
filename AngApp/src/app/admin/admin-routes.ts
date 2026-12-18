import { Routes } from "@angular/router";
import { adminGaurd } from "./admin-guard";

/*
Future child routes: If you later add more routes to adminRoutes, you will need 
data: { preload: false } on each one, or wrap them under a single parent route.
*/
export const adminRoutes: Routes = [
    {
        path: 'Admin/UserList',
        loadComponent: () => import('./user-list/user-list').then(m => m.UserList),
        canActivate: [adminGaurd],
        data: { preload: false } // Excluded from preloading
    },
];