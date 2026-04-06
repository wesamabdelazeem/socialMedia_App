import { Routes } from '@angular/router';
import { AuthLayout } from './core/layouts/auth-layout/auth-layout';
import { Register } from './pages/auth/register/register';
import { Login } from './pages/auth/login/login';
import { MainLayout } from './core/layouts/main-layout/main-layout';
import { Home } from './pages/home/home';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {
        path: '', component: AuthLayout, children: [
            {
                path: 'register', component: Register, title: 'register'
            },
            {
                path: 'login', component: Login, title: 'login'
            }
        ]
    },
    {
        path:'',component:MainLayout,children:[
            {path:'home',component:Home,title:'Home'},
            {path:'profile',component:Profile,title:'profile'}
        ]
    }

];
