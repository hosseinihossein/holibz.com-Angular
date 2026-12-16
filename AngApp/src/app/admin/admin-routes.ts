import { Routes } from "@angular/router";

/*
Future child routes: If you later add more routes to adminRoutes, you will need 
data: { preload: false } on each one, or wrap them under a single parent route.
*/
export const adminRoutes: Routes = [
    {
        path: 'Admin',
        //loadComponent: () => import('./admin-page/admin-page').then(m => m.AdminPage),
        data: { preload: false } // Excluded from preloading
    },
];