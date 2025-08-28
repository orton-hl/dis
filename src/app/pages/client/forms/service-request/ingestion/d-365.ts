import { CommonModule } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";

@Component({
    selector: 'app-d_365-ingestion',
    standalone: true,
    imports: [FieldComponent, Button, Tooltip, Toast, CommonModule],
    providers: [MessageService],
    template: `
        <p-toast />

        <div [class]=" 'flex flex-col ' + (enableEdit ? 'gap-8' : 'gap-4')">
            <div class="mb-1 font-semibold text-xl flex items-center justify-center">
                <span>D365 OAuth2 File Ingestion</span>
            </div>

            <app-field label="OAuth2 Provider"    type="input"    [readOnly]="!enableEdit" [form]="form" fieldPath="oauth_provider" tooltip="e.g., Microsoft, Google, Custom" />
            <app-field label="Client ID"          type="input"    [readOnly]="!enableEdit" [form]="form" fieldPath="client_id" />
            <app-field label="Client Secret"      type="password" [readOnly]="!enableEdit" [form]="form" fieldPath="client_secret" />
            <app-field label="Token URL"          type="input"    [readOnly]="!enableEdit" [form]="form" fieldPath="token_url" />
            <app-field label="Scope"              type="input"    [readOnly]="!enableEdit" [form]="form" fieldPath="scope" />

        </div>

    `
})
export class D365 implements OnInit {
    enableEdit: boolean = true;

    private messageService: MessageService = inject(MessageService);

    form: FormGroup = new FormGroup({
        oauth_provider: new FormControl('', Validators.required),
        client_id: new FormControl('', Validators.required),
        client_secret: new FormControl('', Validators.required),
        token_url: new FormControl('', Validators.required),
        scope: new FormControl('', Validators.required),
    });

    ngOnInit(): void {
    }
}
