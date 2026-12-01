import { Component, input, output, signal } from '@angular/core';

export type ChipView = {
    key: number;
    text: string;
    tone: 'hot' | 'normal';
};

export type AddIntent = {
    draft: string;
};

@Component({
    selector: 'z-list',
    template: `
        <div class="chip-form">
            <input
                class="chip-input"
                placeholder="子添加：输入任务名"
                [value]="draft()"
                (input)="draft.set($any($event.target).value)"
                (keydown.enter)="submit()"
            />
            <button class="chip-add" (click)="submit()">子添加一条</button>
        </div>
        @for (item of items(); track item.key) {
            <div class="chip" [class.hot]="item.tone === 'hot'">
                <span class="chip-key">#{{ item.key }}</span>
                <span class="chip-text">{{ item.text }}</span>
                <span class="chip-tone">{{ item.tone === 'hot' ? '急' : '普' }}</span>
            </div>
        } @empty {
            <div class="chip-empty">（空）</div>
        }
    `,
    styles: `
        :host { display: block; }
        .chip-head { color: #854F0B; font-size: 12px; margin-bottom: 8px; }
        .chip-form { display: flex; gap: 8px; margin-bottom: 10px; }
        .chip-input { flex: 1; min-width: 0; padding: 6px 8px; border: 1px solid #BA7517; border-radius: 6px; }
        .chip-add { white-space: nowrap; padding: 6px 10px; border: 1px solid #BA7517;
            border-radius: 6px; background: #FFFBF2; color: #854F0B; cursor: pointer; }
        .chip { display: flex; align-items: center; gap: 8px; padding: 5px 9px; margin-bottom: 5px;
            border: 1px solid #E5C9A0; border-radius: 6px; background: #FFFDF7; font-size: 13px; }
        .chip.hot { border-color: #A32D2D; background: #FCEBEB; color: #791F1F; }
        .chip-key { opacity: .65; font-size: 11px; }
        .chip-text { flex: 1; }
        .chip-tone { font-size: 11px; opacity: .75; }
        .chip-empty { color: #888; font-size: 13px; }
    `
})
export class ZList {
    items = input.required<ChipView[]>();
    addIntent = output<AddIntent>();
    draft = signal('');

    submit() {
        const text = this.draft();
        if(!text) return;
        this.addIntent.emit({ draft: text });
        this.draft.set('');
    }
}