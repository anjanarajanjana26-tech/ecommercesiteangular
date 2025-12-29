import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Singleview } from './singleview/singleview';
import { Home } from './home/home';

export const routes: Routes = [
    
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},

    {path: 'product',component:Product},
    {path: 'sigleview/:titleid',component:Singleview}
];
