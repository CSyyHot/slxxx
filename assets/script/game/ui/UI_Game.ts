import { _decorator, Component, Prefab, random, RigidBody, RigidBody2D, Tween, UITransform } from "cc";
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
import { Vec2 } from "cc";
import { bezier } from "cc";
import { UtilMgr } from "../../common/UtilMgr";

const { ccclass, property, inspector } = _decorator;

@ccclass
export default class UI_Game extends GameComponent {
    @property(Node)
    levelNode: Node = null;
    @property(Node)
    elimNode: Node = null;
    @property(Item_ElimLoc)
    commonNode: Item_ElimLoc = null;
    @property(Prefab)
    prefabElim: Prefab = null;
    @property(Prefab)
    prefabSprite: Prefab = null;
    //创建小球根节点
    @property(Node)
    dropRoot: Node = null!;

    // private ismoving = false;


    onAdded(param: any): boolean {
        this.init()
        return true;
    }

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
        oops.message.on(EventName.GAME_RESTART, this.onHandler, this);
        oops.message.on(EventName.GAME_NEXT_LEVEL, this.onHandler, this);
    }

    protected start(): void {

    }

    private init() {
        Logic_Game.setIsMoving(false);
        Logic_Game._isOver = false;
        oops.pool.preload(30, PoolType.Item_ElimLoc, 'game');
        oops.pool.preload(30, PoolType.Item_Sprite, 'game');
        oops.pool.preload(30, PoolType.Item_ShowBall, 'game');

        this.initGameState()
        //初始化数据
        Logic_Game.setCurLayerIndex(0);
        this.createPrefabNodeAsync(`level/level${1}`, 'game').then((node) => {
            this.levelNode.addChild(node);
            let src = node.getComponent(LevelBase);
            src.init();

        });

        this.setButton()
    }


    protected onDestroy(): void {
        oops.message.off(EventName.GAME_BUBBLE_BOOM, this.onHandler, this);
        oops.message.off(EventName.GAME_BUBBLE_REMOVE, this.onHandler, this);
        oops.message.off(EventName.GAME_RESTART, this.onHandler, this);
        oops.message.off(EventName.GAME_NEXT_LEVEL, this.onHandler, this);
        // Tween.stopAll();
        // this.initGameState();
        // this.levelNode.removeAllChildren();
    }

    protected onHandler(event: string, arg: any) {
        switch (event) {
            case EventName.GAME_BUBBLE_BOOM:
                this.onGetBubbleBoom(arg);
                break;
            case EventName.GAME_BUBBLE_REMOVE:
                this.onGetBubbleRemove(arg);
                break;
            case EventName.GAME_RESTART:
                this.onRestart();
                break;
            case EventName.GAME_NEXT_LEVEL:
                this.onNextLevel();
                break;
            default:
                break;
        }
    }

    private onGetBubbleBoom(bubble: Item_bubble) {
        if (Logic_Game.getIsMoving()) return;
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
            let cr = roots.find(elim => elim.checkCanEngergy(sp));
            let el = roots.find(elim => elim.checkCanMove(sp));
            let cmCanMove = commmonSrc?.checkCanMove(sp);
            let callback: Function = i == sprites.length - 1 ? call : () => { };
            if (cr) {
                this.move(cr, sp, callback);
            }
            else if (el) {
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
        Tween.stopAll();
        Logic_Game._isOver = true;
        oops.gui.open(UIID.UI_Result, { isWin: isWin });
    }


    private moveToElimLoc(bubble: Item_bubble) {


    }

    private moveType2(tree: Item_ElimLoc, sp: Item_Sprite, callback: Function) {

    }

    private move(tree: Item_ElimLoc, sp: Item_Sprite, callback: Function) {
        // let items = instantiate(this.prefabSprite)

        // this.ismoving = true;
        Logic_Game.setIsMoving(true);
        let index = tree.pushCorlor(sp.color);
        let node = sp.node;
        let spPos = node.getComponent(UITransform).convertToWorldSpaceAR(v3(0, 0));

        let spWPos = tree.node.getComponent(UITransform).convertToNodeSpaceAR(spPos);
        // let aimPoslc = tree.getNowLocation();
        let aimPoslc = tree.getLocationForIndex(index);
        let aimPosWd = tree.node.getComponent(UITransform).convertToWorldSpaceAR(aimPoslc);
        let aimPos = node.parent?.getComponent(UITransform).convertToNodeSpaceAR(aimPosWd);
        let bubble = sp.node.parent?.getComponent(Item_bubble);

        let startPos = node.position.clone();
        let controlPoint = this.getBezierControlPoint(v2(startPos.x, startPos.y), v2(aimPoslc.x, aimPoslc.y), 'left', 25);

        let callBackSp = () => {
            let color = sp.color
            let item = oops.pool.show(PoolType.Item_Sprite);
            item.setScale(v3(0.5, 0.5, 0.5))
            let cmp = item.getComponent(Item_Sprite);
            if (cmp) {
                tree.pushToRoot(cmp, aimPoslc);
                console.log(`color: ${color} aimPoslc ${aimPoslc}`)
                cmp.init(color);
                callback && callback();
            }
            // this.ismoving = false;
            Logic_Game.setIsMoving(false);
        }
        let bezier = [v2(startPos.x, startPos.y), controlPoint, v2(aimPos.x, aimPos.y)];
        UtilMgr.playBezierTween(node, bezier, 1, callBackSp);

        // tween(node).to(1, { position: aimPos }).call(() => {
        //     let color = sp.color
        //     let item = oops.pool.show(PoolType.Item_Sprite);
        //     item.setScale(v3(0.5, 0.5, 0.5))
        //     let cmp = item.getComponent(Item_Sprite);
        //     if (cmp) {
        //         tree.pushToRoot(cmp, aimPoslc);
        //         console.log(color);
        //         cmp.init(color);
        //         callback && callback();
        //     }
        // }).start();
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
        if (Logic_Game._isOver) return;
        let ball = oops.pool.show(PoolType.Item_ShowBall, this.dropRoot, { bundleName: 'game' });
        let rgbody = ball.getComponent(RigidBody2D);
        rgbody.linearVelocity = v2(random() * 0.5 > 0.5 ? 1 : -1, 0);

        let src = ball.getComponent(Item_ShowBall);
        src?.init(color);
    }

    /**
     * 获取贝塞尔曲线控制点
     */
    getBezierControlPoint(
        start: Vec2,
        end: Vec2,
        curveDirection: 'left' | 'right' = 'left',
        angle: number = 25
    ): Vec2 {
        // 确保角度在20-30度范围内
        const clampedAngle = Math.max(20, Math.min(30, angle));
        const angleRadians = (clampedAngle * Math.PI) / 180;

        // 计算起点到终点的距离
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // 计算中点
        const midPoint: Vec2 = v2((start.x + end.x) / 2, (start.y + end.y) / 2);

        // 计算垂直于起点到终点方向的单位向量
        const length = Math.sqrt(dx * dx + dy * dy);
        let normalVectorX = -dy / length;
        let normalVectorY = dx / length;

        // 根据曲线方向调整法向量方向
        if (curveDirection === 'right') {
            normalVectorX = -normalVectorX;
            normalVectorY = -normalVectorY;
        }

        // 根据角度计算控制点距离中点的距离
        // 推导公式：distance = (L/2) / tan(angle/2)，其中L是起点到终点的距离
        const controlPointDistance = (distance / 2) / Math.tan(angleRadians / 2);

        // 计算控制点坐标
        const controlPoint: Vec2 = v2(
            midPoint.x + normalVectorX * controlPointDistance,
            midPoint.y + normalVectorY * controlPointDistance
        );

        return controlPoint;
    }

    /**设置 */
    private btnsetting() {
        oops.gui.open(UIID.UI_Setting);
    }

    private onRestart() {
        this.levelNode.removeAllChildren();
        this.createPrefabNodeAsync(`level/level${1}`, 'game').then((node) => {
            this.levelNode.addChild(node);
            let src = node.getComponent(LevelBase);
            src.init();
        });
        //初始化数据
        Logic_Game.setCurLayerIndex(0);
        let roots = this.elimNode.getComponentsInChildren(Item_ElimLoc);
        let commmonSrc = this.commonNode.getComponent(Item_ElimLoc);
        roots.forEach(item => {
            item.refresh();
        })
        commmonSrc.refresh();
        let length = this.dropRoot.children.length;
        for (let i = length - 1; i >= 0; i--) {
            let item = this.dropRoot.children[i];
            item.removeFromParent();
            oops.pool.put(item);
        }
        Logic_Game.setIsMoving(false);
        Logic_Game._isOver = false;
    }

    private onNextLevel() {
        this.levelNode.removeAllChildren();
        this.createPrefabNodeAsync(`level/level${2}`, 'game').then((node) => {
            this.levelNode.addChild(node);
            let src = node.getComponent(LevelBase);
            src.init();
        });
        //初始化数据
        Logic_Game.setCurLayerIndex(0);
        let roots = this.elimNode.getComponentsInChildren(Item_ElimLoc);
        let commmonSrc = this.commonNode.getComponent(Item_ElimLoc);
        roots.forEach(item => {
            item.refresh();
        })
        commmonSrc.refresh();
        let length = this.dropRoot.children.length;
        for (let i = length - 1; i >= 0; i--) {
            let item = this.dropRoot.children[i];
            item.removeFromParent();
            oops.pool.put(item);
        }
        // this.ismoving = false;
        Logic_Game.setIsMoving(false);
        Logic_Game._isOver = false;
    }

    private btnClear() {
        let roots = this.elimNode.getComponentsInChildren(Item_ElimLoc);
        let commmonSrc = this.commonNode.getComponent(Item_ElimLoc);
        roots.forEach(item => {
            item.refresh();
        })
        commmonSrc.refresh();
        let length = this.dropRoot.children.length;

    }

    private initGameState() {
        let roots = this.elimNode.getComponentsInChildren(Item_ElimLoc);
        let commmonSrc = this.commonNode.getComponent(Item_ElimLoc);
        roots.forEach(item => {
            item.refresh();
        })
        commmonSrc.refresh();
        let length = this.dropRoot.children.length;
        for (let i = length - 1; i >= 0; i--) {
            let item = this.dropRoot.children[i];
            item.removeFromParent();
            oops.pool.put(item);
        }
        this.levelNode.removeAllChildren();
    }


}
