import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'naive-button',
    imports: [MatButton],
    template: `<button matButton="filled"><ng-content /></button>`
})
export class NaiveButton {}