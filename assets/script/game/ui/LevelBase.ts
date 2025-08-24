import { _decorator } from "cc";
import { Component, Node } from "cc";
import Item_bubble from "../item/Item_bubble";
import Item_Sprite from "../item/Item_Sprite";
import { oops } from "db://oops-framework/core/Oops";
import { ElimLocColor } from "../../common/GameConfig";
import Logic_Game from "../logic/Logic_game";
import { GameComponent } from "db://oops-framework/module/common/GameComponent";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class LevelBase extends GameComponent {

    @property(Node)
    node_BubbleRoot: Node = null;

    private _totalLayer: number = 0;
    get totalLayer() {
        return this._totalLayer;
    }

    set totalLayer(value: number) {
        this._totalLayer = value;
    }

    //只显示当前层级以下的泡泡
    private _currentShowLayer: number = 3;

    protected onLoad(): void {

    }

    protected start(): void {

    }

    public init() {
        let allSp = this.node.getComponentsInChildren(Item_Sprite);
        let size = allSp.length;
        if (size % 2 != 0) { oops.gui.toast(`请设置整数个泡泡 , 当前泡泡为${size}个`) }
        let allColor = [];
        for (let i = 0; i < size / 2; i++) {
            let enumValue = Object.values(ElimLocColor);
            enumValue.splice(0, 1);
            let random = enumValue[Math.floor(Math.random() * enumValue.length)];
            allColor.push(random);
        }
        //allcolor复制自身
        allColor = allColor.concat(allColor);
        allColor = Logic_Game.shuffleColors(allColor);
        for (let i = 0; i < allSp.length; i++) {
            allSp[i].init(allColor[i]);
        }

        this._initlayer();
    }

    // 初始化气泡层
    private _initlayer() {
        let children = this.node_BubbleRoot.children;
        this.totalLayer = children.length;
        for (let i = 0; i < children.length; i++) {
            this._initBubble(i);
        }
    }

    private _initBubble(layer: number) {
        let layerRoot = this.node_BubbleRoot.getChildByName(`${layer}`)!;
        let children = layerRoot?.children;
        children?.forEach((child, index) => {
            let cmp = child.getComponent(Item_bubble);
            cmp && (cmp.layer = layer);
            cmp.init();
        });
        let show = layer < this._currentShowLayer;
        layerRoot.active = show;
    }

    /**
     * 检测当前层级是否还有泡泡
     * @param index 当前层级
     * @returns false 表示当前层级没有泡泡 true 表示当前层级有泡泡
     */
    public checkCurrentLayerIndex(index: number) {
        let layerRoot = this.node_BubbleRoot.getChildByName(`${index}`);
        if (layerRoot && layerRoot.children.length > 0) {
            return true;
        }
        return false;
    }

    /**
     * 更新当前层级的泡泡
     * @param index 当前层级
     */
    public updateLayerIndex(index: number) {
        //判断当前层级是否还有泡泡，有则返回当前层级，没有则返回下一层级的泡泡， 再判断index + 1是不是最终层
        if (this.checkCurrentLayerIndex(index)) {
            return index;
        }
        else {
            if (index + 1 < this.totalLayer) {
                let layerRoot = this.node_BubbleRoot.getChildByName(`${index + 1}`)!;
                layerRoot.active = true;
                return index + 1;
            }
            else {
                return 999;
            }
        }
    }

    /**
     * @returns 返回泡泡的根节点
     */
    public getBubbleRoot() {
        return this.node_BubbleRoot;
    }

}
