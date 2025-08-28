import { CommonModule, NgIf } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";
import { RestApiRequest } from "./ingestion/rest-api";
import { FileIngestion } from "./ingestion/file";
import { D365 } from "./ingestion/d-365";
import { DatabaseRequest } from "./ingestion/database";

export const FORM_TYPES = {
    DATA_CHANGE: 'data_change',
    INGESTION: 'ingestion',
    OBSERVABILITY: 'observability',
    OTHER: 'other'
} as const;

export const DATA_CHANGE_ACTIONS = {
    FIX_DATA: 'fix_data',
    DATA_CHANGE: 'data_change'
} as const;

export const INGESTION_SOURCES = {
    REST_API: 'rest_api'
} as const;




@Component({
    selector: 'app-service-request',
    imports: [FieldComponent, Button, Tooltip, Toast, CommonModule, RestApiRequest, FileIngestion, D365, DatabaseRequest, NgIf],
    providers: [MessageService, Button],
    standalone: true,
    template: `
        <p-toast />
        <div class="flex flex-col gap-4">
            <div class="flex flex-col md:flex-row  gap-8">
                <div class="w-full card font-semibold text-xl flex items-center justify-center">
                    <span>Service Request</span>
                </div>
            </div>

            <div class="flex flex-col  gap-8 w-full">
                    <div class="card flex flex-col gap-4">
                        <app-field label="Service" type="dropdown" [readOnly]="!enableEdit" [options]="service_types" [form]="serviceSelectionForm" fieldPath="service" (onChange)="onServiceChange($event)"/>
                    
                        @if(serviceSelectionForm.value.service === 'data_change'){
                            <app-field label="Request" type="dropdown" [readOnly]="!enableEdit" [options]="data_actions_options" [form]="serviceSelectionForm" fieldPath="data_action" (onChange)="onDataActionChange($event)"/>
                        }

                        @if(serviceSelectionForm.value.service === 'ingestion'){
                            <app-field label="Source" type="dropdown" [readOnly]="!enableEdit" [options]="ingestion_sources_options" [form]="serviceSelectionForm" fieldPath="ing_sources" (onChange)="onIngestionSourceChange($event)"/>
                        }
                    </div>
            </div>

           
            <div *ngIf="serviceSelectionForm.value.ing_sources" class="card flex flex-col  gap-8">
                @if(serviceSelectionForm.value.ing_sources === 'file'){
                    <app-file-ingestion/>
                }
                @if(serviceSelectionForm.value.ing_sources === 'rest_api'){
                    <app-res-api-request/>
                }
                @if(serviceSelectionForm.value.ing_sources === 'd_365'){
                    <app-d_365-ingestion/>
                } 
                @if(serviceSelectionForm.value.ing_sources === 'database'){
                    <app-database-request/>
                }
            </div>

        </div>
    `,
})
export class ServiceRequest implements OnInit {
    service_types = [
        { label: 'Data', value: 'data_change' },
        { label: 'Ingestion', value: 'ingestion' },
        { label: 'Observability', value: 'observability' },
        { label: 'Other', value: 'other' },
    ];


    data_actions_options = [
        { label: 'Fix Data', value: 'fix_data' },
        { label: 'Data Change', value: 'data_change' },
    ];



    ingestion_sources_options = [
        { label: 'REST API', value: 'rest_api' },
        { label: 'Database', value: 'database' },
        { label: 'File', value: 'file' },
        { label: 'Dynamic 365', value: 'd_365' },
    ];


    mode?: 'create' | 'update' | 'read' | 'client-update';

    formStructure = {}
    formKeys = []

    icon: string;
    uid: string;
    id: string;
    clientCode: string;
    enableEdit: boolean = true;

    private messageService: MessageService = inject(MessageService);


    serviceSelectionForm: FormGroup = new FormGroup({
        service: new FormControl(undefined, Validators.required),
        data_action: new FormControl(undefined, Validators.required),
        ing_sources: new FormControl(undefined, Validators.required),
    });

    serviceForm: FormGroup = new FormGroup({

    });



    ngOnInit(): void {

    }

    onServiceChange(e: any) {
        this.formStructure = {};
        this.formKeys = [];
        this.serviceSelectionForm.get('data_action')?.setValue(undefined, { emitEvent: true });
        this.serviceSelectionForm.get('ing_sources')?.setValue(undefined);
        this.serviceForm.reset();
    }

    onIngestionSourceChange(sources: any) {
        this.serviceForm.reset();
    }

    onDataActionChange(action: any) {
        this.serviceForm.reset();
    }
}
