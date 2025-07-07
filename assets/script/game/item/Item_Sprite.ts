import { _decorator } from "cc";
import EventName from "../../common/EventName";
import { ElimLocColor } from "../../common/GameConfig";
import { Component } from "cc";
import { GameComponent } from "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent";
import { SpriteFrame } from "cc";
import { Sprite } from "cc";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class Item_Sprite extends GameComponent {


    @property(Sprite)
    private sp_Img = new Sprite();
    private _color: ElimLocColor = ElimLocColor.None;
    public get color(): ElimLocColor {
        return this._color;
    }
    public set color(value: ElimLocColor) {
        this._color = value;
    }

    protected onLoad(): void {
        let enumValue = Object.values(ElimLocColor);
        this.color = enumValue[Math.floor(Math.random() * enumValue.length)];
        this.setSprite(this.sp_Img,`img/sprites/${this.color}/spriteFrame`,'game')
        console.log(' == >2')
    }

    start(){
        // let res = this.getRes(`img/sprites/${this.color}`,SpriteFrame,'game');
  
        // this.sp_Img.spriteFrame = res;
        console.log(' == >3')
    }

    public init(value : ElimLocColor){
        this.color = value;
        this.setSprite(this.sp_Img,`img/sprites/${this.color}/spriteFrame`,'game')
        console.log(' == >1')
    }


    // update (dt) {}
}
