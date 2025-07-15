import { _decorator } from "cc";

const { ccclass, property } = _decorator;

@ccclass
export default class EventName {

    static readonly GAME_BUBBLE_BOOM = "GAME_BUBBLE_BOOM";
    
    //涨层数拉
    static readonly GAME_LAYER_UP = "GAME_LAYER_UP";
    // update (dt) {}
}
