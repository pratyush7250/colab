import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'chat',
    loadComponent: () => import('./chat/chat.page').then( m => m.ChatPage)
  },
  {
    path: 'status',
    loadComponent: () => import('./status/status.page').then( m => m.StatusPage)
  },
  {
    path: 'community',
    loadComponent: () => import('./community/community.page').then( m => m.CommunityPage)
  },
  {
    path: 'call',
    loadComponent: () => import('./call/call.page').then( m => m.CallPage)
  },
   {
    path: 'chat-details/:id',
    loadComponent: () =>
      import('./chat-details/chat-details.page')
        .then(m => m.ChatDetailsPage)
  }
];
