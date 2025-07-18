import { Sprite } from 'cc';
import { _decorator, Component, game, Node } from 'cc';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
import { ElimLocColor } from '../../common/GameConfig';
const { ccclass, property } = _decorator;

@ccclass('Item_ShowBall')
export class Item_ShowBall extends GameComponent {

    @property(Sprite)
    sp_img: Sprite = null!;
    private _color: ElimLocColor = ElimLocColor.None;
    public get color(): ElimLocColor {
        return this._color;
    }
    public set color(value: ElimLocColor) {
        this._color = value;
    }
    start() {

    }

    public init(value : ElimLocColor){
        this.color = value;
        this.setSprite(this.sp_img,`img/sprites/${this.color}/spriteFrame`,'game')
    }
}


