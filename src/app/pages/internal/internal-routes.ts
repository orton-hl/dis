
import { Routes } from '@angular/router';
import { InternalHome } from './internal-home';


export default [
        {
            path: '',
            component: InternalHome,
            children: [
            ]
        },
] as Routes;
