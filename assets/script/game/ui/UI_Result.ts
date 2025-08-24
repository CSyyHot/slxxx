import { Button } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { oops } from 'db://oops-framework/core/Oops';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
import { UIID } from '../common/config/GameUIConfig';
import EventName from '../../common/EventName';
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
        oops.message.dispatchEvent(EventName.GAME_NEXT_LEVEL);
        this.closeMyself();
    }

    private btnRestart() {
        oops.message.dispatchEvent(EventName.GAME_RESTART);
        this.closeMyself();
    }

    private btnShare() {

    }

    private btnHome() {
        this.scheduleOnce(()=>{
            // oops.gui.replace(UIID.UI_Game,UIID.UI_Hall);
            oops.gui.remove(UIID.UI_Game,false);
            oops.gui.open(UIID.UI_Hall);
            this.closeMyself();
        })
    }

    private closeMyself(){
        oops.gui.remove(UIID.UI_Result);
    }
}


