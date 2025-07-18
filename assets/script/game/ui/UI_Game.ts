import { _decorator, Component, Prefab } from "cc";
import EventName from "../../common/EventName";
import Item_ElimLoc from "../item/Item_ElimLoc";
import Item_Sprite from "../item/Item_Sprite";
import Item_bubble from "../item/Item_bubble";
import { v2, tween } from "cc";
import { v3 } from "cc";
import { Node } from "cc";
import { oops } from "../../../../extensions/oops-plugin-framework/assets/core/Oops";
import { PoolType } from "../../common/PoolType";
import { GameComponent } from "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent";
import { instantiate } from "cc";
import Logic_Game from "../logic/Logic_game";
import LevelBase from "./LevelBase";
import { PhysicsSystem2D } from "cc";
import { EPhysics2DDrawFlags } from "cc";
import { ElimLocColor } from "../../common/GameConfig";
import { IEffectParams } from "db://oops-framework/libs/animator-effect/EffectSingleCase";
import { Item_ShowBall } from "../item/Item_ShowBall";
import { UIID } from "../common/config/GameUIConfig";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class UI_Game extends GameComponent {
    @property(Node)
    levelNode: Node = new Node();
    @property(Node)
    elimNode: Node = new Node();
    @property(Item_ElimLoc)
    commonNode: Item_ElimLoc = new Item_ElimLoc();
    @property(Prefab)
    prefabElim: Prefab = new Prefab();
    @property(Prefab)
    prefabSprite: Prefab = new Prefab();
    //创建小球根节点
    @property(Node)
    dropRoot: Node = null!;

    protected onLoad(): void {
        this.addEvent();
        PhysicsSystem2D.instance.enable = true;
        PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.Aabb |
            EPhysics2DDrawFlags.Pair |
            EPhysics2DDrawFlags.CenterOfMass |
            EPhysics2DDrawFlags.Joint |
            EPhysics2DDrawFlags.Shape;
    }

    private addEvent() {
        oops.message.on(EventName.GAME_BUBBLE_BOOM, this.onHandler, this);
        oops.message.on(EventName.GAME_BUBBLE_REMOVE, this.onHandler, this);
    }

    protected start(): void {
        oops.pool.preload(30, PoolType.Item_ElimLoc, 'game');
        oops.pool.preload(30, PoolType.Item_Sprite, 'game');
        oops.pool.preload(30, PoolType.Item_ShowBall, 'game');
        this.createPrefabNodeAsync(`level/level${1}`, 'game').then((node) => {
            this.levelNode.addChild(node);
        });
        //初始化数据
        Logic_Game.setCurLayerIndex(0);
    }


    protected onDestroy(): void {
        oops.message.off(EventName.GAME_BUBBLE_BOOM, this.onHandler, this);
    }

    protected onHandler(event: string, arg: any) {
        switch (event) {
            case EventName.GAME_BUBBLE_BOOM:
                this.onGetBubbleBoom(arg);
                break;
            case EventName.GAME_BUBBLE_REMOVE:
                this.onGetBubbleRemove(arg);
                break;
            default:
                break;
        }
    }

    private onGetBubbleBoom(bubble: Item_bubble) {
        let roots = this.elimNode.getComponentsInChildren(Item_ElimLoc);
        let bubbleRoot = bubble.getBubbleRoot();
        let sprites = bubbleRoot.getComponentsInChildren(Item_Sprite);
        let commmonSrc = this.commonNode.getComponent(Item_ElimLoc);
        let call: Function = () => {
            bubble.remove()
            this.afterMove();
        }
        for (let i = 0; i < sprites.length; i++) {
            let sp = sprites[i];
            let el = roots.find(elim => elim.checkCanMove(sp));
            let cmCanMove = commmonSrc?.checkCanMove(sp);
            let callback: Function = i == sprites.length - 1 ? call : () => { };
            if (el) {
                this.move(el, sp, callback);
            }
            else if (cmCanMove) {
                this.move(this.commonNode, sp, callback);
            }
            else {
                //游戏结束了
                this.GameOver(false);
                break;
            }
        }
    }

    private GameOver(isWin: boolean) {
        oops.gui.open(UIID.UI_Result, { isWin: isWin });
    }


    private moveToElimLoc(bubble: Item_bubble) {


    }

    private move(tree: Item_ElimLoc, sp: Item_Sprite, callback: Function) {
        // let items = instantiate(this.prefabSprite);

        tree.pushCorlor(sp.color);
        let node = sp.node;
        let spPos = node.uiTransform.convertToWorldSpaceAR(v3(0, 0));
        let spWPos = tree.node.uiTransform.convertToNodeSpaceAR(spPos);
        let aimPoslc = tree.getNowLocation();
        let aimPosWd = tree.node.uiTransform.convertToWorldSpaceAR(aimPoslc);
        let aimPos = node.parent?.uiTransform.convertToNodeSpaceAR(aimPosWd);
        let bubble = sp.node.parent?.getComponent(Item_bubble);


        tween(node).to(1, { position: aimPos }).call(() => {
            let color = sp.color
            let item = oops.pool.show(PoolType.Item_Sprite);
            item.setScale(v3(0.5, 0.5, 0.5))
            let cmp = item.getComponent(Item_Sprite);
            if (cmp) {
                tree.pushToRoot(cmp, aimPoslc);
                console.log(color);
                cmp.init(color);
                callback && callback();
            }
        }).start();
    }

    private afterMove() {
        let layer = Logic_Game.getCurLayerIndex();
        let cmp = this.levelNode.getComponentInChildren(LevelBase);
        let bIndexAdd = false;
        if (cmp) {
            bIndexAdd = cmp.checkCurrentLayerIndex(layer);
            let next = cmp.updateLayerIndex(layer);
            if (999 === next) {
                //游戏结束
                this.GameOver(true);
            } else {
                Logic_Game.setCurLayerIndex(next);
                oops.message.dispatchEvent(EventName.GAME_LAYER_UP, next);
            }
        };

    }

    //泡泡移除
    private onGetBubbleRemove(color: ElimLocColor) {
        let ball = oops.pool.show(PoolType.Item_ShowBall, this.dropRoot, { bundleName: 'game' });
        let src = ball.getComponent(Item_ShowBall);
        src?.init(color);
    }

}
