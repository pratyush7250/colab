import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'chat',
        loadComponent: () =>
          import('../chat/chat.page').then((m) => m.ChatPage),
      },
      {
        path: 'status',
        loadComponent: () =>
          import('../status/status.page').then((m) => m.StatusPage),
      },
      {
        path: 'community',
        loadComponent: () =>
          import('../community/community.page').then((m) => m.CommunityPage),
      },
      {
        path: 'call',
        loadComponent: () =>
          import('../call/call.page').then((m) => m.CallPage),
      },
      {
        path: '',
        redirectTo: '/tabs/chat',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/chat',
    pathMatch: 'full',
  },
];
