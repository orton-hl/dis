import { CommonModule } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";

@Component({
    selector: 'app-file-ingestion',
    standalone: true,
    imports: [FieldComponent, Button, Tooltip, Toast, CommonModule],
    providers: [MessageService],
    template: `
        <p-toast />

        <div [class]=" 'flex flex-col ' +( enableEdit ? 'gap-8' : 'gap-4' )">
            <div class="mb-1 font-semibold text-xl flex items-center justify-center">
                <span>File Ingestion</span>
            </div>

            <app-field label="File Name"        type="input"    [readOnly]="!enableEdit" [form]="fileForm" fieldPath="file_name" />
            <app-field label="Attach Sample"    type="file"     [readOnly]="!enableEdit" [form]="fileForm" fieldPath="sample_file" />
            <app-field label="File Layout"      type="textarea" [readOnly]="!enableEdit" [form]="fileForm" fieldPath="file_layout" />
            <app-field label="Users"            type="textarea" [readOnly]="!enableEdit" [form]="fileForm" fieldPath="users" />
            <app-field label="MUD IDs"          type="textarea" [readOnly]="!enableEdit" [form]="fileForm" fieldPath="ids" />
            <app-field label="Ingestion Date"   type="date"     [readOnly]="!enableEdit" [form]="fileForm" fieldPath="ingestion_date" [showTime]="true" />
        </div>

    `
})
export class FileIngestion implements OnInit {
    enableEdit: boolean = true;

    private messageService: MessageService = inject(MessageService);

    fileForm: FormGroup = new FormGroup({
        file_name: new FormControl('', Validators.required),
        sample_file: new FormControl(null, Validators.required), // Might need custom file handling
        file_layout: new FormControl('', Validators.required),
        users: new FormControl('', Validators.required),
        ids: new FormControl('', Validators.required),
        ingestion_date: new FormControl('', Validators.required),
    });

    ngOnInit(): void { }
}
