import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Test } from './components/test/test';

export const routes: Routes = [
    {
        'path': '',
        'component': Home
    },
    {
        'path': 'pirocada',
        'component': Test    
    }
];
