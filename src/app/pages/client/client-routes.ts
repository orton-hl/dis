
import { Routes } from '@angular/router';
import { ClientHome } from './client-home';
import { RegistrationForm } from './forms/registration';
import { ServiceRequest } from './forms/service-request/service-request';
import { ServiceRequestViewComp } from './views/service-request-view-comp';



export default [
        {
            path: '',
            component: ClientHome,
            children: [
                { path: 'register', component: RegistrationForm },
                { path: 'dis', component: ServiceRequest },
                { path: 'service-view', component: ServiceRequestViewComp },
            ]
        },
] as Routes;
