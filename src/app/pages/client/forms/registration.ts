import { NgIf } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import { FieldComponent } from "src/shared/comps/field.component";
import { Tooltip } from 'primeng/tooltip';
import { Toast } from 'primeng/toast';
import { Button } from "primeng/button";

@Component({
    selector: 'app-client-registration',
    imports: [FieldComponent, Button, Tooltip, Toast],
    providers: [MessageService, Button],
    standalone: true,
    template: `
        <p-toast />
        <div class="flex flex-col md:flex-row  gap-8">
            <div class="w-full">
                <div class="card flex flex-col gap-4">
                    <div class="mb-1 font-semibold text-xl flex items-center justify-center">
                        <span>Registration</span>
                    </div>
                    <app-field [label]="'First Name'" [type]="'input'" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="first_name" />
                    <app-field [label]="'Last Name'" [type]="'input'" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="last_name" />
                    <app-field [label]="'Email'" [type]="'input'" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="email" />
                    <app-field [label]="'E N.o'" [type]="'input'" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="contact" />
                    <app-field label="Organisation" type="dropdown" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="contact" />
                    <app-field label="Team" type="input" [readOnly]="!enableEdit" [icon]="''" [form]="registerForm" fieldPath="contact" />
                    
                    <div class="mt-4 font-semibold text-xl flex items-center justify-center">
                        <p-button label="Register" styleClass="w-full "  />
                    </div>
                </div>
            </div>
        </div>
    `,
})
export class RegistrationForm implements OnInit {


    mode?: 'create' | 'update' | 'read' | 'client-update';

    icon: string;
    uid: string;
    id: string;
    clientCode: string;
    enableEdit: boolean = true;

    private messageService: MessageService = inject(MessageService);


    registerForm: FormGroup = new FormGroup({
        first_name: new FormControl(undefined, Validators.required),
        last_name: new FormControl(undefined, Validators.required),
        email: new FormControl(undefined, Validators.required),
        contact: new FormControl(undefined, Validators.required),
    });

    ngOnInit(): void {
        
    }

}
