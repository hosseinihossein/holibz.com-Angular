import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },//RenderMode.Client wont create index.html
  { path: 'Identity/Login', renderMode: RenderMode.Prerender },
  { path: 'Identity/Signup', renderMode: RenderMode.Prerender },
  { path: 'Identity/ResetPassword', renderMode: RenderMode.Prerender },
  { path: 'Identity/Setting', renderMode: RenderMode.Client },
  { path: 'UserAccount/Profile/:userId', renderMode: RenderMode.Client },
  { path: 'UserAccount/Profile', renderMode: RenderMode.Client },
  { path: 'UserAccount/ProfileSetting', renderMode: RenderMode.Client },
  { path: 'Library/:libId', renderMode: RenderMode.Client },
  { path: 'Library/Setting/:libId', renderMode: RenderMode.Client },
  { path: 'Shelf/:shelfId', renderMode: RenderMode.Client },
  { path: 'Shelf/Setting/:shelfId', renderMode: RenderMode.Client },
  { path: 'Document/:docId', renderMode: RenderMode.Client },
  { path: 'Admin/UserList', renderMode: RenderMode.Client },
  /*{
    path: '**',
    renderMode: RenderMode.Prerender
  }*/
];
