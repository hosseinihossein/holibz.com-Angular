import { Routes } from "@angular/router";
import { authGaurd } from "../identity/auth-guard";

export const shelfRoutes: Routes = [
    {
        path: 'Shelf/:shelfId',
        loadComponent: () => import('./shelf-page/shelf-page').then(m => m.ShelfPage),
    },
    {
        path: 'Shelf/Setting/:shelfId',
        loadComponent: () => import('./shelf-page/shelf-setting/shelf-setting').then(m => m.ShelfSetting),
        canActivate: [authGaurd],
    },
];