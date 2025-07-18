import { Button } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
const { ccclass, property } = _decorator;

@ccclass('UI_Result')
export class UI_Result extends GameComponent {

    @property(Node)
    nodeWin: Node = null!;
    @property(Node)
    nodeLose: Node = null!;

    private config: any = {}
    start() {
        this.setButton();

    }

    onAdded(param: any): boolean {
        this.config = param || {};
        let isWin = this.config?.isWin || false;
        this.nodeWin.active = isWin;
        this.nodeLose.active = !isWin;
        return true;
    }

    update(deltaTime: number) {

    }

    private btnNext() {

    }

    private btnRestart() {

    }

    private btnShare() {

    }

    private btnHome() {

    }
}


