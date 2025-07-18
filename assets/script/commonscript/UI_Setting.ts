import { Button } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { GameComponent } from 'db://oops-framework/module/common/GameComponent';
const { ccclass, property } = _decorator;

@ccclass('UI_Setting')
export class UI_Setting extends GameComponent {
    start() {
        this.setButton();
    }

    update(deltaTime: number) {
        
    }

    private btnMusic(btn:Button){

    }

    private btnEffect(btn:Button){
        
    }

    private btnShake(btn:Button){

    }

    
}


