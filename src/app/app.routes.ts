import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import {About} from './about/about';
import {MoreAboutDeveloper} from './more-about-developer/more-about-developer'
import { MoreAboutWebsite } from './more-about-website/more-about-website';

export const routes: Routes = [
    {path:'Welcome', component: Welcome},
    {path: 'About', 
        component: About,
        children: [
            {path: '', redirectTo:'MoreAboutDeveloper',pathMatch: 'full'},
            {path: 'MoreAboutDeveloper', component:MoreAboutDeveloper},
            {path: 'MoreAboutWebsite', component:MoreAboutWebsite}
        ]
    }
];
