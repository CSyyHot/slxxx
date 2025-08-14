import { bezier, Vec3 } from 'cc';
import { v3 } from 'cc';
import { tween } from 'cc';
import { _decorator, Component, Node, v2, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('UtilMgr')
export class UtilMgr {
    /**
    * 二次贝塞尔曲线计算（起点 + 1个控制点 + 终点）
    * @param t 时间参数（0~1）
    * @param p0 起点
    * @param p1 控制点
    * @param p2 终点
    * @returns 计算后的坐标
    */
    public static quadraticBezier(t: number, p0: Vec2, p1: Vec2, p2: Vec2): Vec3 {
        const x = (1 - t) * (1 - t) * p0.x + 2 * t * (1 - t) * p1.x + t * t * p2.x;
        const y = (1 - t) * (1 - t) * p0.y + 2 * t * (1 - t) * p1.y + t * t * p2.y;
        return v3(x, y);
    }

    /**
     * 三次贝塞尔曲线计算（起点 + 2个控制点 + 终点）
     * @param t 时间参数（0~1）
     * @param p0 起点
     * @param p1 控制点1
     * @param p2 控制点2
     * @param p3 终点
     * @returns 计算后的坐标
     */
    public static cubicBezier(t: number, p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2): Vec2 {
        const x =
            (1 - t) ** 3 * p0.x +
            3 * (1 - t) ** 2 * t * p1.x +
            3 * (1 - t) * t ** 2 * p2.x +
            t ** 3 * p3.x;
        const y =
            (1 - t) ** 3 * p0.y +
            3 * (1 - t) ** 2 * t * p1.y +
            3 * (1 - t) * t ** 2 * p2.y +
            t ** 3 * p3.y;
        return new Vec2(x, y);
    }
    /**
     * 获取贝塞尔曲线控制点
     * @param start 起点
     * @param end 终点
     * @param curveDirection 曲线方向，'left' 或 'right'，默认为 'left'
     * @param angle 控制点与起点到终点连线的夹角，默认为 25 度
     */
    public static getBezierControlPoint(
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

    public static playBezierTween(node: Node, bezierPoints: Vec2[], duration: number, callback?: Function) {
        const startPos = bezierPoints.shift();
        const endPos = bezierPoints.pop();
        const CotrPos = bezierPoints.pop();
        let Cotr2Pos = CotrPos?.clone();
        if (bezierPoints.length >= 0) {
            Cotr2Pos = bezierPoints.pop();
        }
        var progressX = (start: number, end: number, current: number, t: number) => {
            current = UtilMgr.quadraticBezier(t, startPos!, CotrPos!, endPos!).x;
            return current;
        };
        var progressY = (start: number, end: number, current: number, t: number) => {
            current = UtilMgr.quadraticBezier(t, startPos!, CotrPos!, endPos!).y;
            return current;
        };

//            tween(node.position)
//       .to(tweenDuration, destPos, { 
//         onUpdate: (target: Vec3, ratio: number) => {
//           node.position = twoBezier(ratio, startPos, middlePos, destPos); 
//         }
//       }).start();
//   }

        let nodeTween = tween(node.position);
        // nodeTween.parallel(
        //     tween().to(duration, { x: endPos?.x }, {
        //         progress: progressX, easing: "smooth", onUpdate: () => {
        //             node.setPosition(v3(startPos?.x, startPos?.y));
        //         }
        //     }),
        //     tween().to(duration, { y: endPos?.y }, {
        //         progress: progressY, easing: "smooth", onUpdate: () => {
        //             node.setPosition(v3(startPos?.x, startPos?.y));
        //         }
        //     }),
        // ).start();
        nodeTween.to(duration, endPos, {
            onUpdate(target, ratio) {
                console.log(node.position);
                node.position = UtilMgr.quadraticBezier(ratio, startPos, CotrPos, endPos);
            }
        }).start();

        if (callback) {
            setTimeout(() => {
                callback();
            }, duration * 1000);
        }
    }
}