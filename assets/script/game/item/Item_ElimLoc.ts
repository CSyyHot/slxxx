import { _decorator, Tween } from "cc";
import { ElimLocColor } from "../../common/GameConfig";
import { Component } from "cc";
import { Enum } from "cc";
import { Vec2 } from "cc";
import { v2, Node, Color } from "cc";
import { Vec3 } from "cc";
import { v3 } from "cc";
import { GameComponent } from "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent";
import Item_Sprite from "./Item_Sprite";
import { tween } from "cc";
import { oops } from "db://oops-framework/core/Oops";
import EventName from "../../common/EventName";
import Logic_Game from "../logic/Logic_game";

const { ccclass, property, inspector } = _decorator;

export enum ElimLocType {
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

    private m_colorList: ElimLocColor[] = [];

    private m_spList: Item_Sprite[] = [];

    private m_Tween: Tween = null;

    @property({
        type: Number,
        displayName: "序号",
    })
    m_index: number = 0;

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

    public init() {
        this.m_colorList = [];
    }

    protected onLoad(): void {
        let enumValue = Object.values(ElimLocColor);
        this.color = enumValue[Math.floor(Math.random() * enumValue.length)];
        // this.setNodeColor(color);
    }

    pushToRoot(i_sp: Item_Sprite, location: Vec3) {
        // this.m_Tween && this.m_Tween.stop();
        this.root.addChild(i_sp.node);
        i_sp.node.setPosition(location);
        if(Logic_Game._isOver) return;
        if (this.type == ElimLocType.common) {
            this._playCommonCollision();
        }
        else if (this.root.children.length >= 2) {
            this._playCollision(this.m_colorList[0]);
            console.log(`清空 ${this.m_index}消除点`);
            this.m_colorList = []; //清空
        }
    }

    pushCorlor(color: ElimLocColor) {
        let noneIndex = this.m_colorList.indexOf(ElimLocColor.None);
        if (noneIndex != -1) {
            this.m_colorList[noneIndex] = color;
            return noneIndex + 1;
        } else {
            this.m_colorList.push(color);
            return this.m_colorList.length;
        }
    }

    public checkCanEngergy(color) {
        let sublist = this.m_colorList.filter((value) => {
            return value != ElimLocColor.None
        })
        let isFull = sublist.length >= this.locationNode.children.length;
        if (isFull) return false;

        if (this.type == ElimLocType.unlock) {
            if (this.m_colorList.indexOf(color) != -1) {
                return true;
            }
        }
        else if (this.type == ElimLocType.common) {
            if (this.m_colorList.indexOf(color) != -1) {
                return true;
            }
        }
    }


    public checkCanMove(sp: Item_Sprite): boolean {
        let sublist = this.m_colorList.filter((value) => {
            return value != ElimLocColor.None
        })
        let isFull = sublist.length >= this.locationNode.children.length;
        if (this.m_colorList.length <= 0) {
            console.log(`检查${this.m_index}无精灵，可以起飞。目标颜色位${sp.color}`)
            return true;
        }
        let color = this.m_colorList[0];
        if (this.type == ElimLocType.unlock) {
            if (this.root.children.length >= this.locationNode.children.length
                || isFull) {
                console.log(`检查${this.m_index}已满，不可以起飞。目标颜色位${sp.color}`)
                return false;
            }
            if (color == sp.color) {
                console.log(`检查${this.m_index}可以起飞。目标颜色位${sp.color}`)
                return true;
            }
        }
        else if (this.type == ElimLocType.common && !isFull) {
            console.log(`检查${this.m_index}公共结点。目标颜色位${sp.color}，可以起飞`)
            return true;
        }
        return false;
    }


    public getNowLocation(): Vec3 {
        let num = this.m_colorList.length;
        //公共结点先判断有没有消除掉的空位
        if (this.type == ElimLocType.common) {
            let noneIndex = this.m_colorList.indexOf(ElimLocColor.None);
            if (noneIndex != -1) {
                num = noneIndex + 1;
            }
        }
        console.log(`获取${this.m_index}位置 ${num}`)
        let node = this.locationNode.getChildByName(num.toString());
        let location = new Vec3();
        if (node) {
            location = node.position
        }
        else {
            location = Vec3.ZERO;
        }

        return location;
    }

    public refresh() {
        this.m_colorList = [];
        for (let i = this.root.children.length - 1; i >= 0; i--) {
            let child = this.root.children[i];
            // 先从父节点移除
            child.removeFromParent();
            // 如果有对象池，回收到对象池
            oops.pool.put(child);
            // 或者直接销毁
            // child.destroy();
        }
    }

    public getLocationForIndex(index: number) {
        let node = this.locationNode.getChildByName(index.toString());
        let location = new Vec3();
        if (node) {
            location = node.position
        }
        else {
            location = Vec3.ZERO;
        }
        return location;
    }

    private setNodeColor(color: ElimLocColor): void {
    }

    private readonly colisiontime = 0.3;
    //播放两个精灵相撞
    private _playCollision(color: ElimLocColor): void {
        console.log('playCollision');
        //寻找两个精灵的中心点
        //播放动画 
        let sp1 = this.root.children[0];
        let sp2 = this.root.children[1];
        let center1 = sp1.getPosition();
        let center2 = sp2.getPosition();
        let center = center1.add(center2).divide3f(2, 2, 1); //divideScalar(2);
        this.m_Tween = tween(this.node).parallel(
            tween(sp1).delay(1).to(this.colisiontime, { position: center }).start(),
            tween(sp2).delay(1).to(this.colisiontime, { position: center }).start()
        ).call(() => {
            oops.message.dispatchEvent(EventName.GAME_BUBBLE_REMOVE, color);
            oops.pool.put(sp1);
            oops.pool.put(sp2);
        }).start();

        // this.scheduleOnce(() => {
        //     //消除一个
        //     oops.message.dispatchEvent(EventName.GAME_BUBBLE_REMOVE, color);
        //     oops.pool.put(sp1);
        //     oops.pool.put(sp2);

        // }, 1 + this.colisiontime);
    }

    private _playCommonCollision(): void {
        //找到两个相同颜色的子结点相撞
        let pairs = this._findSameColor();
        if (pairs.length > 0) {
            pairs.forEach(([item1, item2]) => {
                let color = item1.color;
                let index1 = this.m_colorList.indexOf(color);
                let index2 = this.m_colorList.indexOf(color, index1 + 1);
                if (index1 != -1 && index2 != -1) {
                    this.m_colorList[index1] = ElimLocColor.None;
                    this.m_colorList[index2] = ElimLocColor.None;
                    let sp1 = item1.node
                    let sp2 = item2.node;
                    let center1 = sp1.getPosition();
                    let center2 = sp2.getPosition();
                    let center = center1.add(center2).divide3f(2, 2, 1); //divideScalar(2);
                    this.m_Tween = tween(this.node).parallel(
                        tween(sp1).delay(1).to(this.colisiontime, { position: center }).start(),
                        tween(sp2).delay(1).to(this.colisiontime, { position: center }).start()
                    ).call(() => {
                        oops.message.dispatchEvent(EventName.GAME_BUBBLE_REMOVE, color);
                        oops.pool.put(sp1);
                        oops.pool.put(sp2);
                    }).start();
                    // this.m_colorList.splice(index1, 1);
                    // this.m_colorList.splice(index2, 1);
                }

            })
        }
    }

    private _findSameColor() {
        let all = this.root.getComponentsInChildren(Item_Sprite);
        const colorGroups = all.reduce((groups, item) => {
            const color = item.color;
            if (!groups[color]) {
                groups[color] = [];
            }
            groups[color].push(item);
            return groups;
        }, {} as Record<ElimLocColor, Item_Sprite[]>);

        const result: [Item_Sprite, Item_Sprite][] = [];
        Object.values(colorGroups).forEach((group) => {
            if (group.length >= 2) {
                for (let i = 0; i < group.length; i++) {
                    for (let j = i + 1; j < group.length; j++) {
                        result.push([group[i], group[j]]);
                    }
                }
            }
        });
        return result;
    }
}
