import { _decorator, Component, Node } from 'cc';
import { oops } from 'db://oops-framework/core/Oops';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
import { UIID } from '../../game/common/config/GameUIConfig';
const { ccclass, property } = _decorator;

@ccclass('UI_Collect')
export class UI_Collect extends GameComponent {
    onAdded(param: any): boolean {
        this.init(param)
        return true;
    }

    init(param: any) {
        this.setButton();
        
    }

    btnClose(){
        oops.gui.remove(UIID.UI_Collect);
    }

}

