import { Button, EventTouch } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { oops } from 'db://oops-framework/core/Oops';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
import { Local_Key } from '../common/GameConfig';
const { ccclass, property } = _decorator;

@ccclass('UI_Setting')
export class UI_Setting extends GameComponent {

    @property(Button)
    private musicBtn: Button = null!;
    @property(Button)
    private effectBtn: Button = null!;
    @property(Button)
    private shakeBtn: Button = null!;

    private _openMusic: boolean = true;
    private _openEffect: boolean = true;
    private _openShake: boolean = true;

    private readonly shakeKey = "game_shake";

    start() {
        this.setButton();
        this.refreshButtonState();
    }

    update(deltaTime: number) {

    }

    private btnMusic(event: EventTouch) {
        let btn = event.currentTarget.getComponent(Button);
        this._openMusic = !this._openMusic;
        oops.audio.switchMusic = this._openMusic;
        this.setBtnSwith(btn, this._openMusic);
        oops.audio.save();
    }

    private btnEffect(event: EventTouch) {
        let btn = event.currentTarget.getComponent(Button);
        this._openEffect = !this._openEffect;
        oops.audio.switchEffect = this._openEffect;
        this.setBtnSwith(btn, this._openEffect);
        oops.audio.save();
    }

    private btnShake(event: EventTouch) {
        let btn = event.currentTarget.getComponent(Button);
        this._openShake = !this._openShake;
        oops.storage.set(Local_Key.bLocal_Shake, this._openShake);
        this.setBtnSwith(btn, this._openShake);
    }

    /**
     * 刷新按钮状态
     */
    private refreshButtonState() {
        this._openMusic = oops.audio.switchMusic;
        this._openEffect = oops.audio.switchEffect;
        this._openShake = oops.storage.getBoolean(Local_Key.bLocal_Shake);
        this.setBtnSwith(this.musicBtn, this._openMusic);
        this.setBtnSwith(this.effectBtn, this._openEffect);
        this.setBtnSwith(this.shakeBtn, this._openShake);
    }

    /**
     * 设置按钮
     */
    private setBtnSwith(btn: Button, open: boolean) {
        btn.node.getChildByName("on")!.active = open;
        btn.node.getChildByName("off")!.active = !open;
    }


}


