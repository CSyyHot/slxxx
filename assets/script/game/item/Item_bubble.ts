import { Sprite, tween, UIOpacity } from 'cc';
import { _decorator, Component, Node, Color } from 'cc';
import { ElimLocColor } from '../../common/GameConfig';
import { v3 } from 'cc';
import EventName from '../../common/EventName';
import { oops } from '../../../../extensions/oops-plugin-framework/assets/core/Oops';
import Logic_Game from '../logic/Logic_game';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
const { ccclass, property, inspector } = _decorator;

@ccclass
export default class Item_bubble extends GameComponent {

    //气泡
    @property(Node)
    public NodeMask: Node = null;
    //精灵根节点
    @property(Node) NodeSpRoot: Node = null;

    private _layer: number = 0;
    public get layer(): number {
        return this._layer;
    }
    public set layer(value: number) {
        this._layer = value;
    }
    private _color: ElimLocColor = ElimLocColor.None;
    public get color(): ElimLocColor {
        return this._color;
    }
    public set color(value: ElimLocColor) {
        this._color = value;
    }

    protected onLoad(): void {
        this.node.on(Node.EventType.TOUCH_END, this._onClickBubble, this);

        // this.color = Math.floor(Math.random() * ElimLocColor.Max);

        oops.message.on(EventName.GAME_LAYER_UP, this.onHandler, this);
    }

    public init() {
        this._refreshLayer();
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_END, this._onClickBubble, this);
    }


    protected onHandler(event: string, arg: any) {
        switch (event) {
            case EventName.GAME_LAYER_UP:
                this._refreshLayer();
                break;
        }
    }


    //点击泡泡事件
    private _onClickBubble() {
        if (Logic_Game.getIsMoving()) return;
        if (Logic_Game.getCurLayerIndex() != this.layer) return;
        let opc = this.NodeMask.getComponent(UIOpacity);
        tween(this.NodeMask)
            .to(0.2, { scale: v3(1.5, 1.5, 1.5) })
            .call(() => {
                oops.message.dispatchEvent(EventName.GAME_BUBBLE_BOOM, this);
            })
            .start();
        tween(opc)
            .to(0.2, { opacity: 0 })
            .start();
    }

    //获取泡泡根节点
    public getBubbleRoot(): Node {
        return this.NodeSpRoot;
    }

    public remove() {
        this.node.removeFromParent();
    }

    private _refreshLayer() {
        let opc = this.node.getComponent(UIOpacity);

        let bTop = Logic_Game.getCurLayerIndex() == this.layer
        this.NodeMask.getComponent(Sprite).color = bTop ? Color.GREEN : Color.RED;
        opc.opacity = bTop ? 255 : 0.5 * 255;
    }

    // update (dt) {}
}
