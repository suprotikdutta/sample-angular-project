import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './components/auth/auth-layout/auth-layout.component';
import { AppLayoutComponent } from './components/app/app-layout/app-layout.component';
import { authGuard, redirectIfLoggedIn } from './guards/auth.guard';
import { authDeactivateGuard } from './guards/auth-deactivate.guard';

export const routes: Routes = [
    {
        path: '',
        component: AppLayoutComponent,
        children: [
            {
                path: '',                
                pathMatch: 'full',
                redirectTo: 'posts' 
            },
            {
                path: 'posts',
                loadComponent: () => import('./components/app/posts/posts-list/posts-list.component').then(m => m.PostsListComponent),
                canActivate: [authGuard]
            },
            {
                path: 'posts/create',
                loadComponent: () => import('./components/app/posts/posts-details/posts-details.component').then(m => m.PostsDetailsComponent),
                canActivate: [authGuard]
            },
            {
                path: 'posts/:id/view',
                loadComponent: () => import('./components/app/posts/posts-details/posts-details.component').then(m => m.PostsDetailsComponent),
                canActivate: [authGuard]
            },
            {
                path: 'posts/:id/edit',
                loadComponent: () => import('./components/app/posts/posts-details/posts-details.component').then(m => m.PostsDetailsComponent),
                canActivate: [authGuard]
            }
        ]
    },
    {
        path: 'auth',
        component: AuthLayoutComponent,
        children: [
            {
                path: 'login',
                loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent),
                canActivate: [redirectIfLoggedIn]
            }
        ]
    },
    // Wildcard route
    {
        path: '**',
        redirectTo: 'posts'
    }
];
