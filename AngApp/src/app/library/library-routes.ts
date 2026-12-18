import { Routes } from "@angular/router";
import { authGaurd } from "../identity/auth-guard";

export const libraryRoutes: Routes = [
    {
        path: 'Library/:libId',
        loadComponent: () => import('./library-page/library-page').then(m => m.LibraryPage),
    },
    {
        path: 'Library/Setting/:libId',
        loadComponent: () => import('./library-page/library-setting/library-setting').then(m => m.LibrarySetting),
        canActivate: [authGaurd],
    },
];