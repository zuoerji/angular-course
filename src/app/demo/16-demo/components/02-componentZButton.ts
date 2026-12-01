import {Component, signal} from '@angular/core';
import { MatButton } from '@angular/material/button';

import { NaiveButton } from '../../../ui/naiveButton';
import { ZButton } from '../../../ui/zButton';
/**
 *
 * */


@Component({
    selector: 'component-comm',
    imports: [NaiveButton, MatButton, ZButton],
    templateUrl: './html/component-zButton.html',
})
export class ComponentComm {
    disabled = signal(false);
    loading = signal(false);
    onClick() {
        console.log('click');
    }
}