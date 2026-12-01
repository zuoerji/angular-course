import { Component, signal, computed } from '@angular/core';
import { ZList, ChipView, AddIntent } from '../../../ui/ZList';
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
    imports: [ZList],
    templateUrl: './html/component-control-advance.html',
    styleUrl: './css/index.css',
})
export class ComponentComm {
    tasks = signal<Task[]>([
        { id: 1, title: '键盘', owner: '左耳', urgent: true },
        { id: 2, title: '鼠标', owner: '阿岩', urgent: false },
    ]);

    chips = computed<ChipView[]>(() =>
        this.tasks().map((t) => ({
            key: t.id,
            text: t.title,
            tone: t.urgent ? 'hot' : 'normal',
        })),
    );

    onAddChild(intent: AddIntent) {
        const id = this.tasks().length + 1;
        this.tasks.update(t => [
            ...t,
            {
                id,
                title: intent.draft,
                owner: '快捷添加',
                urgent: false,
            }
        ])
    }

    addFull() {
        const id = this.tasks().length + 1;
        this.tasks.update(ts => [
            ...ts,
            {
                id,
                title: '父组件添加',
                owner: '左耳',
                urgent: true,
            }
        ])
    }

    renameLast() {
        this.tasks.update(ts => ts.map((t, i) => ( i === ts.length - 1 ? { ...t, title: `${t.title}-改`}: t)))
    }
}