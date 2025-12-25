import { Routes } from '@angular/router';
import { Home } from "./pages/home";
import { Products } from "./pages/products/products";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'products',
    component: Products,
    children: []
  },
  {
    path: '**',
    redirectTo: '/',
    pathMatch: 'full'
    // status: 404
  },
];
