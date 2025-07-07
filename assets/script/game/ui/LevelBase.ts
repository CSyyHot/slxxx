import { _decorator } from "cc";
import { Component , Node} from "cc";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class LevelBase extends Component {

    @property(Node)
    node_BubbleRoot: Node = new Node();

    protected onLoad(): void {
        
    }

    protected start(): void {
        
    }

    public init(){

    }

    private _initlayer(){
        let children = this.node_BubbleRoot.children;
        for (let i = 0; i < children.length; i++) {
            this._initBubble(i);
        }
    }

    private _initBubble(layer:number){
        
        
    }

    /**
     * @returns 返回泡泡的根节点
     */
    public getBubbleRoot() {
        return this.node_BubbleRoot;
    }
    
}
