import { Component } from '@angular/core';
import { NotificationsWidget } from './widgets/notifications';
import { RegistrationForm } from './forms/registration';
import { ServiceRequest } from './forms/service-request/service-request';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-client-home',
    standalone: true,
    imports: [NotificationsWidget, RegistrationForm, ServiceRequest, RouterModule],
    template: `
        <!-- <app-notifications-widget/> -->


        <!-- <div class="grid grid-cols-12 gap-20 justify-between">
            <app-client-registration class="col-span-6"/>
            <app-service-request class="col-span-6"/>
        </div> -->

        <router-outlet></router-outlet>

        

    `,
})
export class ClientHome {
}