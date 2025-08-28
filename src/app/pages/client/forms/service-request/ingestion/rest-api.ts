import { CommonModule, NgIf } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";


@Component({
    selector: 'app-res-api-request',
    imports: [FieldComponent, Button, Tooltip, Toast, CommonModule],
    providers: [MessageService, Button],
    standalone: true,
    template: `
        <p-toast />
        

        <div [class]=" 'flex flex-col ' +( enableEdit ? 'gap-8' : 'gap-4' )">

            <div class="mb-1 font-semibold text-xl flex items-center justify-center">
                <span>Api Ingestion</span>
            </div>

            <app-field label="API Locations"        type="textarea" [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="api_locations" />
            <app-field label="Account Owner"        type="input"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="account_owner" />
            <app-field label="Network Location"     type="input"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="network_location" />
            <app-field label="Endpoint"             type="input"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="endpoint" />
            <app-field label="Response Format"      type="input"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="response_format" />
            <app-field label="Whitelisting"         type="textarea" [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="whitelisting" />
            <app-field label="Frequency"            type="dropdown"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="frequency" [options]=frequencyOptions />
            
            @if(serviceForm.get('frequency')?.value === 'cron'){
                <app-field label="Cron"             type="input"    [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="cron" />
            }

            
            <app-field label="Actual Start Date"    type="date"     [readOnly]="!enableEdit" [form]="serviceForm" fieldPath="actual_start_date"  [showTime]="true"/>
        </div>
    `,
})
export class RestApiRequest implements OnInit {
    service_types = [
        'Data Change',
        'Ingestion',
        'Observability',
        'Other',
    ];

    frequencyOptions = [
        { label: 'Hourly', value: 'hourly' },
        { label: 'Daily', value: 'daily' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
        { label: 'Quarterly', value: 'quarterly' },
        { label: 'Annually', value: 'annually' },
        { label: 'On Demand', value: 'on_demand' },
        { label: 'Cron', value: 'cron' },
    ];

    mode?: 'create' | 'update' | 'read' | 'client-update';

    icon: string;
    uid: string;
    id: string;
    clientCode: string;
    enableEdit: boolean = true;

    private messageService: MessageService = inject(MessageService);


    serviceForm: FormGroup = new FormGroup({
        api_locations: new FormControl('', Validators.required),
        account_owner: new FormControl('', Validators.required),
        network_location: new FormControl('', Validators.required),
        endpoint: new FormControl('', Validators.required),
        response_format: new FormControl('', Validators.required),
        whitelisting: new FormControl('', Validators.required),
        frequency: new FormControl('', Validators.required),
        cron: new FormControl('', Validators.required),
        actual_start_date: new FormControl('', Validators.required),
    });

    ngOnInit(): void { }
 
}
