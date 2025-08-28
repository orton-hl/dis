
import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FieldComponent } from "src/shared/comps/field.component";


@Component({
    standalone: true,
    selector: 'app-home',
    template: `
     <!-- <div class="bg-amber-300">fw</div> -->

    <!-- <app-field label="Income N.o" type="input" [readOnly]="false" icon="" [form]="companyForm" fieldPath="tax_income_no" /> -->
     <!-- <app-client-registration/> -->

     <router-outlet></router-outlet>

    
    `,
    imports: [FieldComponent, RouterModule]
})
export class Home {
    companyForm = new FormGroup({
    })
}