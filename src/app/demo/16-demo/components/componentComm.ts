import {
    Component,
    effect,
    ElementRef,
    signal,
    viewChild,
    afterRenderEffect,
    computed,
    linkedSignal
} from '@angular/core';
import { ZButton, Appearance } from '../../../ui/zButton';
import { JsonPipe } from '@angular/common';

/**
 *
 * */
interface Story {
    name: string;
    label: string;
    appearance: Appearance;
    disabled: boolean;
    loading: boolean;
    ariaLabel: string;
}

const STORIES: Story[] = [
    { name: 'Primary', label: '保存', appearance: 'filled', disabled: false, loading: false, ariaLabel: '保存表单' },
    { name: 'Outlined', label: '取消', appearance: 'outlined', disabled: false, loading: false, ariaLabel: '取消操作' },
    { name: 'Loading', label: '提交中', appearance: 'filled', disabled: false, loading: true, ariaLabel: '正在提交' },
    { name: 'Disabled', label: '不可点', appearance: 'tonal', disabled: true, loading: false, ariaLabel: '当前不可用' },
];

@Component({
    selector: 'component-comm',
    imports: [ZButton, JsonPipe],
    templateUrl: './html/component-comm.html',
    styleUrl: './style/theme.css'
})
export class ComponentComm {
    stories = STORIES;
    current = linkedSignal(() => STORIES[0]);

    argsText = computed(() => this.current());

    onClick(item: Story) {
        console.log(item);
        this.current.set(item);
    }

    bump() {
        console.log('bump');
    }
}