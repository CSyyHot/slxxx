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
import { tween } from "cc";
import { oops } from "db://oops-framework/core/Oops";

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
        if(this.root.children.length >= 2){
            this._playCollision();
            this.m_colorList = [];
        }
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
    }

    private readonly colisiontime = 0.3;
    //播放两个精灵相撞
    private _playCollision(): void {
        console.log('playCollision');
        //寻找两个精灵的中心点
        //播放动画 
        let sp1 = this.root.children[0];
        let sp2 = this.root.children[1];
        let center1 = sp1.getPosition();
        let center2 = sp2.getPosition();
        let center = center1.add(center2).divide3f(2,2,1); //divideScalar(2);
        tween(sp1).delay(1).to(this.colisiontime, { position: center }).start();
        tween(sp2).delay(1).to(this.colisiontime, { position: center }).start();
        this.scheduleOnce(()=>{
            oops.pool.put(sp1);
            oops.pool.put(sp2);
        }, 1 + this.colisiontime);
    }
}
