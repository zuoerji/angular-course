import {Component, signal} from '@angular/core';

import { ZlField, ZFieldAction } from '../../../ui/zField';

/**
 *
 * */


@Component({
    selector: 'component-comm',
    imports: [ZlField, ZFieldAction],
    templateUrl: './html/component-field.html',
})
export class ComponentComm {
    text = signal('angular');
}