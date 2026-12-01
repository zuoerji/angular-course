import {Component, effect, ElementRef, signal, viewChild, afterRenderEffect } from '@angular/core';
import { ZButton } from '../../../ui/zButton';
import { MatButton } from '@angular/material/button';

/**
 *
 * */


@Component({
    selector: 'component-comm',
    imports: [ZButton, MatButton],
    templateUrl: './html/component-theme.html',
    styleUrl: './style/theme.css'
})
export class ComponentComm {
   primary = signal('#005cbb');
   scope = viewChild('scope', { read: ElementRef });

   constructor() {
       afterRenderEffect(() => {
           const color = this.primary();
           const el = this.scope()?.nativeElement as HTMLElement | undefined;
           if (el) el.style.setProperty('--mat-sys-primary', color);
       })
   }
}