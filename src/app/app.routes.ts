import { Routes } from '@angular/router';
import { Home } from './home';
import { Dicas } from './dicas';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'dicas', component: Dicas },
];
