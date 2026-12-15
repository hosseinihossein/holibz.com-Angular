import { Routes } from "@angular/router";
import { unsavedChangesGuard } from "./document-page/unsaved-guard";

export const documentRoutes: Routes = [
    {
        path: 'Document/:docId',
        loadComponent: () => import('./document-page/document-page').then(m => m.DocumentPage),
        canDeactivate: [unsavedChangesGuard],
    },
];