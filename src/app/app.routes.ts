import { Portfolio } from './components/portfolio/portfolio';
import { Home } from './components/home/home';
import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
{path:'',redirectTo:'home',pathMatch:'full'},
{path:"home",component:Home,title:'home '},
{path:"about",component:About,title:'about '},
{path:"Portfolio",component:Portfolio,title:'home '},
{path:"contact",component:Contact,title:'contact '},

];
