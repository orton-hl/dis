import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  input,
  OnChanges,
  OnInit,
  Output,
  output,
  Renderer2,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {Checkbox} from 'primeng/checkbox';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {IconField} from 'primeng/iconfield';
import {InputIcon} from 'primeng/inputicon';
import {InputText} from 'primeng/inputtext';
import {MultiSelect} from 'primeng/multiselect';
import {DatePipe, NgIf, NgTemplateOutlet} from '@angular/common';
import {Select} from 'primeng/select';
import {TextareaModule} from 'primeng/textarea';
import {DatePicker, DatePickerModule} from 'primeng/datepicker';
import {Tag} from 'primeng/tag';
import {InputGroupModule} from 'primeng/inputgroup';
import {InputGroupAddonModule} from 'primeng/inputgroupaddon';
import {ButtonModule} from 'primeng/button';
import { DateParserPipe } from './_tools/pipes/date-parser.pipe';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
    selector: 'app-field',
    standalone: true,
    imports: [
        Checkbox,
        FormsModule,
        IconField,
        InputGroupModule,
        OverlayBadgeModule,
        ButtonModule,
        InputGroupAddonModule,
        InputIcon,
        InputText,
        MultiSelect,
        NgIf,
        FileUploadModule,
        Select,
        ReactiveFormsModule,
        NgTemplateOutlet,
        TextareaModule,
        DatePickerModule,
        DateParserPipe,
        DateParserPipe,
        DatePipe,
        Tag,
        DateParserPipe
    ],
    template: `

        <div class="grid grid-cols-12 gap-2 items-start">
            <label for="name3" class="flex items-center col-span-12 mt-2 md:col-span-4 md:mb-0">{{ label() }}</label>
            <div class="col-span-12 md:col-span-8">
                <ng-container
                    *ngTemplateOutlet="
                    fromControlTemp;
                    context: {
                        readOnly: readOnly(),
                        options: options(),
                        dateSelectionMode: dateSelectionMode(),
                        showTime: showTime(),
                        hourFormat: hourFormat(),
                        type: type(),
                        fc: form().get(fieldPath())

                    }
                "
                />
            </div>
        </div>

        <ng-template #fromControlTemp let-name="name" let-type="type" let-readOnly="readOnly" let-showTime="showTime" let-hourFormat="hourFormat" let-dateSelectionMode="dateSelectionMode" let-disabled="disabled" let-fc="fc" let-options="options">
            <ng-container *ngIf="fc">

                <ng-container *ngIf="type === 'password' && !readOnly">
                    <p-icon-field [class]="'w-full  ' + (fc.invalid && fc.touched ? '  border-solid error border-1 border-round-md' : '')">
                        <input type="password" pInputText class="w-full" [formControl]="fc" />
                        <p-inputicon [class]="'pi '" />
                    </p-icon-field>
                </ng-container>

                <ng-container *ngIf="type === 'input' && !readOnly">
                    <p-icon-field [class]="'w-full  ' + (fc.invalid && fc.touched ? '  border-solid error border-1 border-round-md' : '')">
                        <input type="text" pInputText class="w-full"  [formControl]="fc" />
                        <p-inputicon [class]="'pi '" />
                    </p-icon-field>
                </ng-container>


                <ng-container *ngIf="type === 'textarea' && !readOnly">
                    <div [class]="'w-full  ' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                        <textarea rows="5" cols="30" pTextarea class="w-full"  [formControl]="fc"></textarea>
                    </div>
                </ng-container>

                <ng-container *ngIf="type === 'file' && !readOnly">
                    <div [class]="'w-full flex flex-row justify-between  ' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                        <p-fileupload #fu mode="basic" chooseLabel="Choose" chooseIcon="pi pi-upload" name="demo[]" url="https://www.primefaces.org/cdn/api/upload.php" maxFileSize="1000000" />
                        <p-button label="Upload"  severity="secondary" />
                    </div>
                </ng-container>

                <ng-container *ngIf="type === 'checkbox' && !readOnly">
                    <div [class]="'w-full  ' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                        <p-checkbox class="w-full "  [formControl]="fc" [binary]="true" />
                    </div>
                </ng-container>

                <ng-container *ngIf="type === 'dropdown' && !readOnly">
                    <p-select [class]="'w-full ' + (fc.invalid && fc.touched ? ' border-solid error ' : '')" [filter]="optionFilter()" [formControl]="fc"  [optionLabel]="optionLabel()" [optionValue]="optionValue()" appendTo="body" [options]="options" (onChange)="onChange.emit($event.value)"/>
                </ng-container>

                <ng-container *ngIf="type === 'multi-select' && !readOnly">
                    <p-multi-select [class]="'w-full ' + (fc.invalid && fc.touched ? ' border-solid error ' : '')" [filter]="optionFilter()" [formControl]="fc" [optionLabel]="optionLabel()" [optionValue]="optionValue()" appendTo="body" [options]="options" (onChange)="onChange.emit($event.value)"/>
                </ng-container>

                <ng-container *ngIf="type === 'date' && !readOnly">
                    <div [class]="'w-full  ' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                        @if (dateSelectionMode !== 'multiple') {
                            <p-date-picker
                                #pDatePicker
                                appendTo="body"
                                [class]="'w-full ' + (dateSelectionMode === 'multiple' ? ' -hidden ' : '')"
                                [iconDisplay]="'input'"
                                [view]="dateView()"
                                [formControl]="fc"
                                [showTime]="showTime"
                                [showIcon]="true"
                                inputId="icondisplay"
                            ></p-date-picker>
                        }
                        @if (dateSelectionMode === 'multiple') {
                            <p-date-picker
                                #pDatePicker
                                appendTo="body"
                                [class]="'w-full ' + (dateSelectionMode === 'multiple' ? ' -hidden ' : '')"
                                [iconDisplay]="'input'"
                                [showTime]="showTime"
                                [view]="dateView()"
                                [formControl]="fc"
                                [showIcon]="true"
                                selectionMode="multiple"
                                inputId="icondisplay"
                            ></p-date-picker>

                            <div class="flex flex-row flex-wrap gap-6 pt-2">
                                @for (date of fc.value; track $index) {
                                    <p-tag  severity="secondary" value="{{ date | date: dateFormat() }}" />
                                }
                            </div>
                        }
                    </div>
                </ng-container>

                <ng-container *ngIf="type === 'tags' && !readOnly">
                    <div class="w-full flex flex-col">
                        <div [class]="'w-full  ' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                            <p-inputgroup>
                                <input pInputText [formControl]="tagForm" placeholder="tags" />

                                <p-inputgroup-addon>
                                    <i class="pi pi-plus" (click)="addTag()"></i>
                                </p-inputgroup-addon>
                            </p-inputgroup>
                        </div>
                        <div [class]="'w-full flex flex-row flex-wrap gap-2 p-5' + (fc.invalid && fc.touched ? ' border-solid error border-1 border-round-md ' : '')">
                            @for (tag of fc.value; track tag.id) {
                                <p-overlay-badge value="x" severity="danger" (click)="removeTag(tag)" class="cursor-pointer hover:border-gray-50">
                                    <p-tag [value]="tag"  severity="success" class="mx-1" />
                                </p-overlay-badge>
                            }
                        </div>
                    </div>
                </ng-container>

                <ng-container *ngIf="readOnly" class="">
                    <div class=" w-full h-full flex align-items-center ">
                        <span *ngIf="type === 'date'" class="bg-bluegray-100 w-full"> {{ fc.value | dateParser: (dateFormat() ? dateFormat() : 'dd / MMM / yyy') }} </span>
                        <span *ngIf="type !== 'date'" class="bg-bluegray-100 w-full"> {{ fc.value }} </span>
                    </div>
                </ng-container>
            </ng-container>
        </ng-template>
    `,
    styles: `
        :host {
            display: block;
        }
    `
})
export class FieldComponent implements OnChanges, AfterViewInit, OnInit {
    label = input<string>(undefined);
    type = input<'password' | 'input' | 'textarea' | 'checkbox' | 'dropdown' | 'multi-select' | 'date' | 'tags'| 'file'>();
    fieldPath = input<string>();
    options? = input<any[]>();
    readOnly? = input<boolean>(false);
    showTime = input<boolean>(undefined);
    hourFormat = input<string>(undefined);
    icon? = input<string>(undefined);
    dateFormat? = input<string>('dd / MMM / yyyy');
    dateSelectionMode? = input<'single' | 'multiple' | 'range'>('single');
    disable? = input<boolean>(false);
    form = input<FormGroup<any>>(undefined);
    // formControl = input<FormControl>(undefined);
    dateView = input<'date' | 'month' | 'year'>('date');

    dateInitValue? = input<Date | Date[] | undefined>();

    optionLabel= input<string>('label');
    optionValue= input<string>('value');
    optionFilter= input<boolean>(false);

    @Output() onChange = new EventEmitter<any>();

    tagForm: FormControl | undefined = undefined;

    @ViewChild('pDatePicker', { read: DatePicker }) pDatePickerRef: DatePicker;

    private renderer: Renderer2 = inject(Renderer2);
    private chd: ChangeDetectorRef = inject(ChangeDetectorRef);

    dateClick(event) {
        this.pDatePickerRef.overlayVisible = true;
        this.chd.markForCheck();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (this.type() === 'tags') {
            this.tagForm = new FormControl(null, [Validators.required]);
        }
    }

    ngAfterViewInit(): void {
        this.chd.markForCheck();
    }

    addTag() {
        if (this.tagForm.invalid) {
            return;
        }

        const newTag = this.tagForm.value;

        if (this.form().get(this.fieldPath()).value) {
            const tagsList: string[] = this.form().get(this.fieldPath()).value;
            tagsList.push(newTag);
            this.form().get(this.fieldPath()).setValue(tagsList);
        } else {
            this.form().get(this.fieldPath()).setValue([newTag]);
        }

        this.tagForm.reset();
    }

    removeTag(tag: string) {
        if (this.form().get(this.fieldPath()).value) {
            const tagsList: string[] = Array.from(this.form().get(this.fieldPath()).value);
            const _s = new Set(tagsList);
            _s.delete(tag);

            this.form().get(this.fieldPath()).setValue(Array.from(_s.values()));
        }
    }

    ngOnInit(): void {
        if (this.type() === 'date') {
            this.tagForm = new FormControl(null, [Validators.required]);
        }
    }

    
}
