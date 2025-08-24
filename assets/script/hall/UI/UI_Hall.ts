import { _decorator, Component, Label, Node } from 'cc';
import { oops } from 'db://oops-framework/core/Oops';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
import { UIID } from '../../game/common/config/GameUIConfig';
import { BundleName } from '../../common/GameConfig';
const { ccclass, property } = _decorator;

@ccclass('UI_Hall')
export class UI_Hall extends GameComponent {

    @property(Node)
    private levelRoot: Node = null;
    @property(Node)
    private levelnameRoot: Node = null;
    onAdded(param: any): boolean {
        this.init(param)
        return true;
    }

    init(param: any) {
        this.setButton();
        this.initLevelRoot();
    }

    private btnStart() {
        // oops.gui.replaceAsync(UIID.UI_Hall,UIID.UI_Game);
        oops.gui.remove(UIID.UI_Hall, false);

        this.scheduleOnce(()=>{
            oops.gui.open(UIID.UI_Game);
        })

    }
    private btnSetting() {
        oops.gui.open(UIID.UI_Setting);
    }

    private initLevelRoot() {
        // this.levelRoot.children.forEach((item: Node) => {
        //     item.on(Node.EventType.TOUCH_END,)
        // })
        this.levelnameRoot.children.forEach((item: Node, index: number) => {
            item.getComponent(Label).string = `${index + 1}`
        })
    }

    private btnGamecircle() {
        oops.gui.toast('Function is DevelopMent cc');
    }
    private btnShoucang() {
        oops.gui.toast('Function is DevelopMent cc');
    }
    private btnShare() {
        oops.gui.toast('Function is DevelopMent cc');
    }
    private btnRank() {
        oops.gui.toast('Function is DevelopMent cc');
    }
    private btnCollet() {
        oops.gui.open(UIID.UI_Collect);
    }
    private btnMore() {
        oops.gui.toast('Function is DevelopMent cc');
    }
}

