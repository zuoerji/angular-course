import { Component, input } from '@angular/core';
import { ComponentComm } from './components/componentComm';


@Component({
    selector: 'demo19',
    imports: [ComponentComm],
    template: `
    <component-comm></component-comm>
  `
})

export class Demo19 {}