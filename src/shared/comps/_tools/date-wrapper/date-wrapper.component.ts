import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import {FormControl, FormsModule, ReactiveFormsModule} from "@angular/forms";
import { NgIf } from '@angular/common';

@Component({
  selector: 'p-date-picker-wrapper',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    DatePicker,
    NgIf
  ],
  template:  `
   <p-date-picker  appendTo="body"   class="w-full "   [iconDisplay]="'input'"    dateFormat="dd MM yy" [formControl]="fc"  [showIcon]="true" inputId="icondisplay"/>

  `,
  styleUrls: []
})
export class DateWrapperComponent {
  @Input() fc? : FormControl;
  @Input() dateFormat? : string;
  @Input() value? :  "input" | "button";
}
