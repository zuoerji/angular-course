import { Component, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonToggleModule, MatButtonToggleChange, MatButtonToggle, MatButtonToggleGroup} from '@angular/material/button-toggle';
/**
 * 组件官网: https://material.angular.dev/components/button/overview
 * 1. 安装 @angullar/matrial
 * 2. 使用
 * 3. 在 angular.json styles 里面配置样式:"node_modules/@angular/material/prebuilt-themes/azure-blue.css",
 * 4. 在 index.html 中 配置 icon
 *  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
 * */

@Component({
    selector: 'component-comm',
    imports: [MatButtonModule, MatIconModule, MatDividerModule, MatButtonToggleModule],
    templateUrl: './html/component-button.html',
})
export class ComponentComm {
    myToggle = viewChild.required('myToggle',  { read: MatButtonToggleGroup  });
    toggleHandle(event: MatButtonToggleChange) {
        console.log(event,'===event====');
    }
    onClick() {
        const group = this.myToggle();
        group.value = 'underline';
    }
}