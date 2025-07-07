import { tween } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { ElimLocColor } from '../../common/GameConfig';
import { v3 } from 'cc';
import EventName from '../../common/EventName';
import { oops } from '../../../../extensions/oops-plugin-framework/assets/core/Oops';
const { ccclass, property, inspector } = _decorator;

@ccclass
export default class Item_bubble extends Component {

    //气泡
    @property(Node) 
    public NodeMask: Node = new Node();
    //精灵根节点
    @property(Node) NodeSpRoot: Node = new Node();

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
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_END, this._onClickBubble, this);
    }

    //点击泡泡事件
    private _onClickBubble() {
        tween(this.NodeMask)
        .to(0.2, { opacity: 0, scale: v3(1.5,1.5,1.5) })
            .call(() => {
                oops.message.dispatchEvent(EventName.GAME_BUBBLE_BOOM, this);
            })
            .start();
    }

    //获取泡泡根节点
    public getBubbleRoot():Node {
        return this.NodeSpRoot;
    }

    public remove(){
        this.node.removeFromParent();
    }

    // update (dt) {}
}
