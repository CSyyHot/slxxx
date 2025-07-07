import { _decorator } from "cc";
import { ElimLocColor } from "../../common/GameConfig";
import { Component } from "cc";
import { Enum } from "cc";
import { Vec2 } from "cc";
import { v2 , Node , Color} from "cc";
import { Vec3 } from "cc";
import { v3 } from "cc";
import { GameComponent } from "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent";
import Item_Sprite from "./Item_Sprite";

const { ccclass, property, inspector } = _decorator;

export enum ElimLocType{
    lock = 0,
    unlock = 1,
    common = 2,
}

@ccclass
export default class Item_ElimLoc extends GameComponent {
    get color(): ElimLocColor {
        return this.m_color;
    }  
    set color(value: ElimLocColor) {
        this.m_color = value;
    }
    private m_color: ElimLocColor = ElimLocColor.None;

    private m_colorList :ElimLocColor[] = [];

    @property({
        type: Enum(ElimLocType),
        displayName: "消除类型",
        tooltip: "消除类型",
    })
    type: ElimLocType = ElimLocType.common;
    //消除点
    @property(Node)
    root: Node = new Node();

    //收集点
    @property(Node)
    locationNode: Node = new Node();

    public init(){
        this.m_colorList = [];
    }

    protected onLoad(): void {
        let enumValue = Object.values(ElimLocColor);
        this.color = enumValue[Math.floor(Math.random() * enumValue.length)];
        // this.setNodeColor(color);
    }

    pushToRoot(i_sp:Item_Sprite, location: Vec3){
        
        this.root.addChild(i_sp.node);
        i_sp.node.setPosition(location);
    }

    pushCorlor(color:ElimLocColor){
        this.m_colorList.push(color);
    }


    public checkCanMove(sp : Item_Sprite): boolean {

        if(this.m_colorList.length <= 0) return true;
        let color = this.m_colorList[0];
        if(this.type == ElimLocType.unlock)
        {
            if(this.root.children.length >= this.locationNode.children.length) return false;
            if(color == sp.color) return true;
        }
        else if(this.type == ElimLocType.common && this.root.children.length < this.locationNode.children.length) return true;
        return false;
    }


    public getNowLocation(): Vec3 {
        let num = this.m_colorList.length;
        let node = this.locationNode.getChildByName(num.toString());
        let location = new Vec3();
        if(node){
            location = node.position
        }
        else{
            location = Vec3.ZERO;
        }

        return location;
    }

    private setNodeColor(color: ElimLocColor): void {
        // switch (color) {
        //     case ElimLocColor.Red:
        //         this.node.color = Color.RED;
        //         break;
        //     case ElimLocColor.Blue:
        //         this.node.color = Color.BLUE;
        //         break;
        //     case ElimLocColor.Green:
        //         this.node.color = Color.GREEN;
        //         break;
        //     case ElimLocColor.Yellow:
        //         this.node.color = Color.YELLOW;
        //         break;
        //     case ElimLocColor.Purple:
        //         this.node.color = Color.MAGENTA;
        //         break;
        //     case ElimLocColor.Orange:
        //         this.node.color = Color.YELLOW;
        //         break;
        //     case ElimLocColor.Cyan:
        //         this.node.color = Color.CYAN;
        //         break;
        //     case ElimLocColor.White:
        //         this.node.color = Color.WHITE;
        //         break;
        //     case ElimLocColor.Black:
        //         this.node.color = Color.BLACK;
        //         break;
        //     case ElimLocColor.Gray:
        //         this.node.color = Color.GRAY;
        //         break;
        //     default:
        //         this.node.color = Color.WHITE;
        //         break;
        // }
    }
}
