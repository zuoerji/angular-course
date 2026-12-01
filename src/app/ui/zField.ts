import {
    Component,
    InjectionToken,
    WritableSignal,
    contentChildren,
    forwardRef,
    inject,
    input,
    model,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
    MatFormField,
    MatHint,
    MatLabel,
} from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

export interface ZFieldContext {
    readonly value: WritableSignal<string>;
    clear(): void;
}

export const Z_FIELD_CTX = new InjectionToken<ZFieldContext>('Z_FIELD_CTX');

/** 子部件：不通过 input 从外部拿值，而是向祖先注入同一个上下文 signal */
@Component({
    selector: 'z-field-action',
    imports: [MatButton],
    template: `
    <button matButton="text" (click)="fire()">
      <ng-content />
      <span class="act-value">（看到：{{ current() }}）</span>
    </button>
  `,
    styles: `
    .act-value {
      color: #6b7280;
      font-size: 12px;
    }
  `,
})
export class ZFieldAction {
    private readonly ctx = inject(Z_FIELD_CTX, { optional: true });

    protected current(): string {
        const v = this.ctx?.value() ?? '';
        return v === '' ? '空' : v;
    }

    protected fire(): void {
        this.ctx?.clear();
    }
}

/** 父部件：一个 model() 当唯一数据源，input / hint / 清空 / 投影子部件都读它 */
@Component({
    selector: 'z-field',
    imports: [MatButton, MatFormField, MatInput, MatLabel],
    providers: [{ provide: Z_FIELD_CTX, useExisting: forwardRef(() => ZlField) }],
    template: `
    <mat-form-field appearance="outline">
        <mat-label>{{ label() }}</mat-label>
      <input matInput [value]="value()" (input)="onInput($event)" placeholder="输入点什么" />
    </mat-form-field>

    <div class="field-foot">
      <button matButton="text" (click)="clear()">父部件清空</button>
      <ng-content select="z-field-action" />
    </div>
  `
})
export class ZlField implements ZFieldContext {
    readonly value = model('');
    label = input('字段标签');

    protected onInput(e: Event): void {
        this.value.set((e.target as HTMLInputElement).value);
    }

    clear(): void {
        this.value.set('');
    }
}
