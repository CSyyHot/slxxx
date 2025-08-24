import { _decorator } from "cc";
import { SingletonMgr } from "../../common/SingletonMgr";
// import { SingletonMgr } from "../../framework/SingletonManager";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class Logic_Game extends SingletonMgr<Logic_Game> {
    private logic_key:string = "Logic_Game"
    private static _layerIndex:number = 0;
    private static _level:number = 0;
    private static _isMoving:boolean = false;
    public static _isOver:boolean = false;
    private constructor(){
        super();
    }

    //获取当前执行到那一层了
    public static getCurLayerIndex():number{
        return this._layerIndex;
    }

    public static setCurLayerIndex(index:number){
        this._layerIndex = index;
    }

    //获取当前走到哪一关了
    public static getCurLevel():number{
        return this._level;
    }

    public static setCurLevel(level:number){
        this._level = level;
    }

    //判断是否在移动
    public static getIsMoving():boolean{
        
        return this._isMoving;
    }

    public static setIsMoving(isMoving:boolean){
        this._isMoving = isMoving;
    }

    
    public static shuffleColors(colors:any[]):any[]{
        for (let i = colors.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [colors[i], colors[j]] = [colors[j], colors[i]];
        }
        return colors;
    }

    
}

