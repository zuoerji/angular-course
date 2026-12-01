
import { Component, signal, input, output } from '@angular/core';

@Component({
    selector: 'z-counter-free',
    template: `
        <div class="row">
            <button (click)="add()"> 加 </button>
            <span class="val">{{ count() }}</span>
        </div>
    `,
    styles: `
        .row { display: flex; align-items: center; gap: 10px; }
        button { display:flex; justify-content: center; align-items: center; width: 34px; height: 34px; border-radius: 6px; border: 1px solid #185FA5; background: #E6F1FB; color: #0C447C; cursor: pointer; font-size: 18px; }
        .val { min-width: 46px; font-size: 22px; font-weight: 500; color: #0C447C; }
    `
})
export class ZCounterFree {
    count = signal(0);
    add() {
        this.count.update( n => n + 1);
    }
}

@Component({
    selector: 'z-counter-bound',
    template: `
        <div class="row">
            <button (click)="addRequest.emit()"> 加 </button>
            <span class="val"> {{ value() }} </span>
        </div>
    `,
    styles: `
        .row { display: flex; align-items: center; gap: 10px; }
        button {display:flex; justify-content: center; align-items: center; width: 34px; height: 34px; border-radius: 6px; border: 1px solid #BA7517; background: #FFFBF2; color: #854F0B; cursor: pointer; font-size: 18px; }
        .val { min-width: 46px; font-size: 22px; font-weight: 500; color: #854F0B; }
    `
})
export class ZCounterBound {
    value = input.required<number>();
    addRequest = output();
}