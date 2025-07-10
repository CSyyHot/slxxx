import { _decorator } from "cc";
import { Component, Node } from "cc";
import Item_bubble from "../item/Item_bubble";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class LevelBase extends Component {

    @property(Node)
    node_BubbleRoot: Node = new Node();

    private _totalLayer: number = 0;
    get totalLayer() {
        return this._totalLayer;
    }

    set totalLayer(value: number) {
        this._totalLayer = value;
    }

    protected onLoad(): void {
        this._initlayer();
    }

    protected start(): void {

    }

    public init() {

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
        let layerRoot = this.node_BubbleRoot.getChildByName(`${layer}`);
        let children = layerRoot?.children;
        children?.forEach((child, index) => {
            let cmp = child.getComponent(Item_bubble);
            cmp && (cmp.layer = layer);
        })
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

    public updateLayerIndex(index: number) {
    }

    /**
     * @returns 返回泡泡的根节点
     */
    public getBubbleRoot() {
        return this.node_BubbleRoot;
    }

}
