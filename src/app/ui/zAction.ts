
import {booleanAttribute, Component, input, output} from '@angular/core';

export type ZTone = 'primary' | 'danger';

@Component({
    selector: 'z-action',
    template: `
        <button
            type="button"
            class="btn"
            [class.danger]="tone() === 'danger'"
            [disabled]="busy()"
            (click)="fired.emit(tone())"
        >
            {{ label() }}
            <span class="busy">{{ busy() }}</span>
        </button>
    `,
    styles:`
        .btn {
            min-width: 150px; padding: 8px 14px; border: 1px solid #185FA5;
            border-radius: 6px; background: #E6F1FB; color: #0C447C; cursor: pointer;
        }
        .danger { border-color: #A32D2D; background: #FCEBEB; color: #791F1F; }
        .btn:disabled { opacity: .55; cursor: not-allowed; }
        .busy { font-size: 11px; opacity: .75; margin-left: 6px; }
    `
})
export class ZAction {
    // 必填,不传就报错
    label = input.required<string>();
    // 收窄 + 默认值: 只允许两种取值
    tone = input<ZTone>('primary');
    // transform: HTML 里面写空属性 busy 也能拿到 true 而非空字符串
    busy = input(false, { transform: booleanAttribute });
    // 输出
    fired = output<ZTone>();
}