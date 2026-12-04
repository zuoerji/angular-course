import { Component, signal, computed, viewChild, TemplateRef } from '@angular/core';
/**
 * 变更检测
 * OnPush 是一种变更检测策略，意思是"没人叫我，我就不检查自己"
 *
 * 1. 抛出问题: 改一个数字,需不需要整个页面都重置
 * 2. 这是示意代码, 不是 angular 源码,只是告诉大家 angular22 有一个 onPush 的模式,大概是这样的实现思路,源码要复杂很多
 *
 *
 * */
type CdStrategy = 'OnPush' | 'Eager';
type CdView = { strategy: CdStrategy; reads: Set<string>; dirty: boolean; runs: number };

class MiniChangeDetection {
    private views = new Map<string, CdView>();

    register(name: string, strategy: CdStrategy, reads: string[]): void {
        this.views.set(name, { strategy, reads: new Set(reads), dirty: false, runs: 0 });
    }

    write(signalName: string): void {
        for (const v of this.views.values()) {
            if (v.reads.has(signalName)) v.dirty = true;
        }
    }

    detect(): string[] {
        const executed: string[] = [];
        for (const [name, v] of this.views) {
            if (v.strategy === 'OnPush' && !v.dirty) continue; // OnPush 未标脏 → 整棵跳过
            v.runs++;
            v.dirty = false;
            executed.push(name);
        }
        return executed;
    }
}



@Component({
    selector: 'component-comm',
    templateUrl: './html/component-comm.html',
})
export class ComponentComm {
    cd = new MiniChangeDetection();
    runs = signal({ A: 0, B: 0, C: 0 });
    last = signal('（还没检测）');
    constructor() {
        this.cd.register('A', 'OnPush', ['s1']);
        this.cd.register('B', 'OnPush', ['s2']);
        this.cd.register('C', 'Eager', []);
    }
    write(s: string): void {
        this.cd.write(s);
        const executed = this.cd.detect();
        this.runs.update((r) => ({
            A: r.A + (executed.includes('A') ? 1 : 0),
            B: r.B + (executed.includes('B') ? 1 : 0),
            C: r.C + (executed.includes('C') ? 1 : 0),
        }));
        this.last.set(executed.join('、') || '（全跳过）');
    }
}