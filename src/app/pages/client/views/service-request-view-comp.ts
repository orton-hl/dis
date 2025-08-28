import { Component } from '@angular/core';
import { Timeline } from 'primeng/timeline';
import { PopoverModule } from 'primeng/popover';
import { Button } from 'primeng/button';
import { JsonPipe } from '@angular/common';
interface EventItem {
    event?: string;
    date?: string;
    icon?: string;
    color?: string;
    image?: string;
    details?: string;
}

@Component({
    selector: 'app-client-home',
    standalone: true,
    imports: [Timeline, PopoverModule, Button, JsonPipe],
    template: `
        <div class="card">
            <div class="mb-4 font-semibold text-xl flex items-center justify-center">
                <span>FILE INGESTION   DIS-365</span> 
            </div>

            <p-timeline [value]="events"  >
                <ng-template #opposite let-event>
                    <small class="text-surface-500 dark:text-surface-400">{{ event.date }}</small>
                </ng-template>
                <ng-template #content let-event>

                    <div (click)="op.toggle($event); selectedEvent = event">
                         {{ event.event }} 
                    </div>

                    
                </ng-template>
            </p-timeline>
        </div>


        <p-popover #op (onHide)="selectedEvent = null">
            <ng-template #content>
                <p class="flex flex-col p-3  w-80" >
                 {{selectedEvent.details}}
                </p>
            </ng-template>
        </p-popover>

    `,
})
export class ServiceRequestViewComp {
    events: EventItem[];

    selectedEvent: EventItem | null = null;

    constructor() {
        this.events = [
            {
                event: 'REQUEST_RECEIVED',
                date: '28/08/2025 09:00',
                icon: 'pi pi-inbox',
                color: '#2196F3',
                image: 'data-request.jpg',
                details: 'Initial data processing request received from the client system.'
            },
            {
                event: 'REQUIREMENTS_UPLOADED',
                date: '28/08/2025 09:10',
                icon: 'pi pi-upload',
                color: '#3F51B5',
                image: 'upload-docs.jpg',
                details: 'All necessary documentation and requirements uploaded for processing.'
            },
            {
                event: 'VALIDATION',
                date: '28/08/2025 09:30',
                icon: 'pi pi-check-circle',
                color: '#4CAF50',
                details: 'Uploaded files and inputs were successfully validated for correctness and completeness.'
            },
            {
                event: 'TRANSFORMATION',
                date: '28/08/2025 10:00',
                icon: 'pi pi-cog',
                color: '#FFC107',
                details: 'Data transformation tasks executed, converting input formats into target schema.'
            },
            {
                event: 'LOADING_TO_TARGET',
                date: '28/08/2025 10:45',
                icon: 'pi pi-cloud-upload',
                color: '#FF5722',
                details: 'Transformed data is being loaded into the target system or database.'
            },
            {
                event: 'EXECUTION_COMPLETE',
                date: '28/08/2025 11:00',
                icon: 'pi pi-check',
                color: '#607D8B',
                details: 'All processing steps completed successfully and confirmed by the system.'
            }
        ];


    }
}