import { Component } from '@angular/core';


@Component({
    selector: 'app-internal-home',
    template: `
        <h1>Internal Home</h1>
        <p>Welcome to the internal home page!</p>
    `,
    styles: [`
        h1 {
            color: #2c3e50;
            margin-bottom: 16px;
        }
        p {
            font-size: 16px;
        }
    `]
})
export class InternalHome {}