import { Component } from '@angular/core';
import { ZAction, ZTone } from '../../../ui/zAction';
/**
 * 契约设计
 * 1. 外面能传什么进来
 * 2. 组件会网外发什么
 * 3. 哪些东西不归外面管
 *
 * 条款：
 *  1. 必填
 *  2. 收窄
 *  3. 归一
 *  4. 通知
 *
 *  契约没有组件内部怎么实现，如果把 button 换成 div 同样也能执行
 *
 *
 *  收窄:
 *     1. "strictTemplates": true -> tsconfig.json
 *     2. 使用 变量的形式
 * */

@Component({
    selector: 'component-comm',
    imports: [ZAction],
    templateUrl: './html/component-contract.html',
})
export class ComponentComm {
    tone: ZTone = 'primary';
    onFired(from: string, tone: ZTone) {
        console.log(from, tone);
    }
}