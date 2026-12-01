import { Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';

export type Appearance = 'filled' | 'outlined'| 'text' | 'tonal' | 'elevated';

@Component({
    selector: 'z-button',
    imports: [MatButton],
    template: `
        <button
            [matButton]="appearance()"
            [disabled]="disabled() || loading()"
            [attr.aria-busy]="loading() ? 'true' : null"
            [attr.data-test]="dataTest() || null"
            (click)="pressed.emit()"
        >
            @if (loading()) {
                处理中....
            } @else {
                <ng-content />
            }
        </button>
    `
})
export class ZButton {
    /** 转发：外观 */
    readonly appearance = input<Appearance>('filled');
    /** 转发：禁用 */
    readonly disabled = input(false);
    /** 转发：data-* */
    readonly dataTest = input('');
    /** 封装层新增的唯一契约 */
    readonly loading = input(false);
    /** 转发：点击事件 */
    readonly pressed = output<void>();
}