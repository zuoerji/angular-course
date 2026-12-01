import {Component, signal} from '@angular/core';
import { ZCounterBound, ZCounterFree } from '../../../ui/zCounter';
/**
 * 受控/非受控
 *
 * */

@Component({
    selector: 'component-comm',
    imports: [ZCounterFree, ZCounterBound],
    templateUrl: './html/component-control.html',
})
export class ComponentComm {
    parent = signal(2);

    add() {
        this.parent.update( n => n + 1);
    }
}