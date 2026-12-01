import { Component, signal, computed, viewChild, TemplateRef } from '@angular/core';
import { ZPanel } from '../../../ui/ZPanel';
/**
 * 受控/非受控
 *
 * */

type Task = {
    id: number;
    title: string;
    owner: string;
    urgent: boolean;
};


@Component({
    selector: 'component-comm',
    imports: [ZPanel],
    styleUrl: './css/index.css',
    templateUrl: './html/component-comm.html',
})
export class ComponentComm {
    tpl = viewChild<TemplateRef<{ $implicit: string[] }>>('rowTpl');
    names = signal(['Angular', 'signal', 'zoneLess']);

    add() {
        this.names.update((n) => [...n, `第 ${n.length + 1} 项`])
    }
    clear() {
        this.names.set([]);
    }
}