import { NgTemplateOutlet } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';

@Component({
    selector: "z-panel",
    imports: [NgTemplateOutlet],
    template: `
        <div class="panel">
            <header><ng-content select="[zlHead]">默认标题</ng-content></header>
            <section>
                @if (rowTpl()) {
                    <ng-container
                            [ngTemplateOutlet]="rowTpl()!"
                            [ngTemplateOutletContext]="{ $implicit: rows() }"
                    />
                } @else {
                    <ng-content>默认正文</ng-content>
                }
            </section>
        </div>
    `,
    styles: `
        .panel { border: 1px solid #B5D4F4; border-radius: 8px; padding: 10px 14px; background: #F6F9FF; }
        header { color: #185FA5; font-weight: 500; margin-bottom: 6px; }
        section { color: #2C2C2A; font-size: 13px; }
    `,
})
export class ZPanel {
    rowTpl = input<TemplateRef<{ $implicit: string[] }> | null>(null);
    rows = input<string[]>([]);
}