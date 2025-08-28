import { CommonModule } from "@angular/common";
import { Component, OnInit, inject, computed, effect } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";
import { ActivatedRoute } from "@angular/router";

@Component({
    selector: 'app-database-request',
    standalone: true,
    imports: [FieldComponent, Button, Tooltip, Toast, CommonModule],
    providers: [MessageService],
    template: `
        <p-toast></p-toast>

        <div [class]="'flex flex-col ' + (enableEdit ? 'gap-8' : 'gap-4')">
            <div class="mb-1 font-semibold text-xl flex items-center justify-center">
                <span>Database Ingestion</span>
            </div>

            <app-field label="Connection Type" type="dropdown" [form]="serviceForm" fieldPath="connection_type" [options]="connectionTypeOptions" [readOnly]="!enableEdit" />

            <app-field label="Host"             type="input"    [form]="serviceForm"  fieldPath="host"    [readOnly]="!enableEdit" />
            <app-field label="Port"             type="input"    [form]="serviceForm"  fieldPath="port"    [readOnly]="!enableEdit" />
            <app-field label="Database Name"    type="input"    [form]="serviceForm"  fieldPath="database" [readOnly]="!enableEdit" />
            <app-field label="Username"         type="input"    [form]="serviceForm"  fieldPath="username" [readOnly]="!enableEdit" />
            <app-field label="Password"         type="password" [form]="serviceForm"  fieldPath="password" [readOnly]="!enableEdit" />

        </div>
    `
})
export class DatabaseRequest implements OnInit {
    private messageService = inject(MessageService);
    private route = inject(ActivatedRoute);

    connectionTypeOptions = [
        { label: 'MySQL', value: 'mysql' },
        { label: 'PostgreSQL', value: 'postgresql' },
        { label: 'SQL Server', value: 'sqlserver' },
        { label: 'Oracle', value: 'oracle' },
        { label: 'SQLite', value: 'sqlite' },
        { label: 'MongoDB', value: 'mongodb' },
        { label: 'Other', value: 'other' },
    ];

    serviceForm: FormGroup = new FormGroup({
        connection_type: new FormControl('postgres', Validators.required),
        host: new FormControl('', Validators.required),
        port: new FormControl('', [Validators.required, Validators.pattern(/^\d+$/)]),
        database: new FormControl('', Validators.required),
        username: new FormControl('', Validators.required),
        password: new FormControl('', Validators.required),
    });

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

    enableEdit = true;
    recordId?: string;

    ngOnInit(): void {
        
    }

    

}
