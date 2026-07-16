import { Routes } from '@angular/router';
import { LoginPage } from './login-page/login-page';
import { Home } from './home/home';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPage
    },
    {
        path:'',
        component: Home
    }
];
