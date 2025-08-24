System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8", "__unresolved_9", "__unresolved_10", "__unresolved_11", "__unresolved_12"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Prefab, random, RigidBody2D, Tween, UITransform, EventName, Item_ElimLoc, Item_Sprite, Item_bubble, v2, v3, Node, oops, PoolType, GameComponent, Logic_Game, LevelBase, PhysicsSystem2D, EPhysics2DDrawFlags, Item_ShowBall, UIID, UtilMgr, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _crd, ccclass, property, inspector, UI_Game;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfEventName(extras) {
    _reporterNs.report("EventName", "../../common/EventName", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_ElimLoc(extras) {
    _reporterNs.report("Item_ElimLoc", "../item/Item_ElimLoc", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_Sprite(extras) {
    _reporterNs.report("Item_Sprite", "../item/Item_Sprite", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_bubble(extras) {
    _reporterNs.report("Item_bubble", "../item/Item_bubble", _context.meta, extras);
  }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPoolType(extras) {
    _reporterNs.report("PoolType", "../../common/PoolType", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLogic_Game(extras) {
    _reporterNs.report("Logic_Game", "../logic/Logic_game", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLevelBase(extras) {
    _reporterNs.report("LevelBase", "./LevelBase", _context.meta, extras);
  }

  function _reportPossibleCrUseOfElimLocColor(extras) {
    _reporterNs.report("ElimLocColor", "../../common/GameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_ShowBall(extras) {
    _reporterNs.report("Item_ShowBall", "../item/Item_ShowBall", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIID(extras) {
    _reporterNs.report("UIID", "../common/config/GameUIConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUtilMgr(extras) {
    _reporterNs.report("UtilMgr", "../../common/UtilMgr", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Prefab = _cc.Prefab;
      random = _cc.random;
      RigidBody2D = _cc.RigidBody2D;
      Tween = _cc.Tween;
      UITransform = _cc.UITransform;
      v2 = _cc.v2;
      v3 = _cc.v3;
      Node = _cc.Node;
      PhysicsSystem2D = _cc.PhysicsSystem2D;
      EPhysics2DDrawFlags = _cc.EPhysics2DDrawFlags;
    }, function (_unresolved_2) {
      EventName = _unresolved_2.default;
    }, function (_unresolved_3) {
      Item_ElimLoc = _unresolved_3.default;
    }, function (_unresolved_4) {
      Item_Sprite = _unresolved_4.default;
    }, function (_unresolved_5) {
      Item_bubble = _unresolved_5.default;
    }, function (_unresolved_6) {
      oops = _unresolved_6.oops;
    }, function (_unresolved_7) {
      PoolType = _unresolved_7.PoolType;
    }, function (_unresolved_8) {
      GameComponent = _unresolved_8.GameComponent;
    }, function (_unresolved_9) {
      Logic_Game = _unresolved_9.default;
    }, function (_unresolved_10) {
      LevelBase = _unresolved_10.default;
    }, function (_unresolved_11) {
      Item_ShowBall = _unresolved_11.Item_ShowBall;
    }, function (_unresolved_12) {
      UIID = _unresolved_12.UIID;
    }, function (_unresolved_13) {
      UtilMgr = _unresolved_13.UtilMgr;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b81eerSTwtE1YDJaMmRUOkl", "UI_Game", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Prefab', 'random', 'RigidBody', 'RigidBody2D', 'Tween', 'UITransform']);

      __checkObsolete__(['v2', 'tween']);

      __checkObsolete__(['v3']);

      __checkObsolete__(['Node']);

      __checkObsolete__(['instantiate']);

      __checkObsolete__(['PhysicsSystem2D']);

      __checkObsolete__(['EPhysics2DDrawFlags']);

      __checkObsolete__(['Vec2']);

      __checkObsolete__(['bezier']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", UI_Game = (_dec = property(Node), _dec2 = property(Node), _dec3 = property(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
        error: Error()
      }), Item_ElimLoc) : Item_ElimLoc), _dec4 = property(Prefab), _dec5 = property(Prefab), _dec6 = property(Node), ccclass(_class = (_class2 = class UI_Game extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "levelNode", _descriptor, this);

          _initializerDefineProperty(this, "elimNode", _descriptor2, this);

          _initializerDefineProperty(this, "commonNode", _descriptor3, this);

          _initializerDefineProperty(this, "prefabElim", _descriptor4, this);

          _initializerDefineProperty(this, "prefabSprite", _descriptor5, this);

          //创建小球根节点
          _initializerDefineProperty(this, "dropRoot", _descriptor6, this);
        }

        // private ismoving = false;
        onAdded(param) {
          this.init();
          return true;
        }

        onLoad() {
          this.addEvent();
          PhysicsSystem2D.instance.enable = true;
          PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.Aabb | EPhysics2DDrawFlags.Pair | EPhysics2DDrawFlags.CenterOfMass | EPhysics2DDrawFlags.Joint | EPhysics2DDrawFlags.Shape;
        }

        addEvent() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.on((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_BUBBLE_BOOM, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.on((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_BUBBLE_REMOVE, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.on((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_RESTART, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.on((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_NEXT_LEVEL, this.onHandler, this);
        }

        start() {}

        init() {
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setIsMoving(false);
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver = false;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).pool.preload(30, (_crd && PoolType === void 0 ? (_reportPossibleCrUseOfPoolType({
            error: Error()
          }), PoolType) : PoolType).Item_ElimLoc, 'game');
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).pool.preload(30, (_crd && PoolType === void 0 ? (_reportPossibleCrUseOfPoolType({
            error: Error()
          }), PoolType) : PoolType).Item_Sprite, 'game');
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).pool.preload(30, (_crd && PoolType === void 0 ? (_reportPossibleCrUseOfPoolType({
            error: Error()
          }), PoolType) : PoolType).Item_ShowBall, 'game');
          this.initGameState(); //初始化数据

          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setCurLayerIndex(0);
          this.createPrefabNodeAsync("level/level" + 1, 'game').then(node => {
            this.levelNode.addChild(node);
            var src = node.getComponent(_crd && LevelBase === void 0 ? (_reportPossibleCrUseOfLevelBase({
              error: Error()
            }), LevelBase) : LevelBase);
            src.init();
          });
          this.setButton();
        }

        onDestroy() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.off((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_BUBBLE_BOOM, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.off((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_BUBBLE_REMOVE, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.off((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_RESTART, this.onHandler, this);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.off((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_NEXT_LEVEL, this.onHandler, this); // Tween.stopAll();
          // this.initGameState();
          // this.levelNode.removeAllChildren();
        }

        onHandler(event, arg) {
          switch (event) {
            case (_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_BUBBLE_BOOM:
              this.onGetBubbleBoom(arg);
              break;

            case (_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_BUBBLE_REMOVE:
              this.onGetBubbleRemove(arg);
              break;

            case (_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_RESTART:
              this.onRestart();
              break;

            case (_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_NEXT_LEVEL:
              this.onNextLevel();
              break;

            default:
              break;
          }
        }

        onGetBubbleBoom(bubble) {
          var _this = this;

          if ((_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).getIsMoving()) return;
          var roots = this.elimNode.getComponentsInChildren(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          var bubbleRoot = bubble.getBubbleRoot();
          var sprites = bubbleRoot.getComponentsInChildren(_crd && Item_Sprite === void 0 ? (_reportPossibleCrUseOfItem_Sprite({
            error: Error()
          }), Item_Sprite) : Item_Sprite);
          var commmonSrc = this.commonNode.getComponent(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);

          var call = () => {
            bubble.remove();
            this.afterMove();
          };

          var _loop = function _loop() {
            var sp = sprites[i];
            var cr = roots.find(elim => elim.checkCanEngergy(sp));
            var el = roots.find(elim => elim.checkCanMove(sp));
            var cmCanMove = commmonSrc == null ? void 0 : commmonSrc.checkCanMove(sp);
            var callback = i == sprites.length - 1 ? call : () => {};

            if (cr) {
              _this.move(cr, sp, callback);
            } else if (el) {
              _this.move(el, sp, callback);
            } else if (cmCanMove) {
              _this.move(_this.commonNode, sp, callback);
            } else {
              //游戏结束了
              _this.GameOver(false);

              return 1; // break
            }
          };

          for (var i = 0; i < sprites.length; i++) {
            if (_loop()) break;
          }
        }

        GameOver(isWin) {
          Tween.stopAll();
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver = true;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.open((_crd && UIID === void 0 ? (_reportPossibleCrUseOfUIID({
            error: Error()
          }), UIID) : UIID).UI_Result, {
            isWin: isWin
          });
        }

        moveToElimLoc(bubble) {}

        moveType2(tree, sp, callback) {}

        move(tree, sp, callback) {
          var _node$parent, _sp$node$parent;

          // let items = instantiate(this.prefabSprite)
          // this.ismoving = true;
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setIsMoving(true);
          var index = tree.pushCorlor(sp.color);
          var node = sp.node;
          var spPos = node.getComponent(UITransform).convertToWorldSpaceAR(v3(0, 0));
          var spWPos = tree.node.getComponent(UITransform).convertToNodeSpaceAR(spPos); // let aimPoslc = tree.getNowLocation();

          var aimPoslc = tree.getLocationForIndex(index);
          var aimPosWd = tree.node.getComponent(UITransform).convertToWorldSpaceAR(aimPoslc);
          var aimPos = (_node$parent = node.parent) == null ? void 0 : _node$parent.getComponent(UITransform).convertToNodeSpaceAR(aimPosWd);
          var bubble = (_sp$node$parent = sp.node.parent) == null ? void 0 : _sp$node$parent.getComponent(_crd && Item_bubble === void 0 ? (_reportPossibleCrUseOfItem_bubble({
            error: Error()
          }), Item_bubble) : Item_bubble);
          var startPos = node.position.clone();
          var controlPoint = this.getBezierControlPoint(v2(startPos.x, startPos.y), v2(aimPoslc.x, aimPoslc.y), 'left', 25);

          var callBackSp = () => {
            var color = sp.color;
            var item = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.show((_crd && PoolType === void 0 ? (_reportPossibleCrUseOfPoolType({
              error: Error()
            }), PoolType) : PoolType).Item_Sprite);
            item.setScale(v3(0.5, 0.5, 0.5));
            var cmp = item.getComponent(_crd && Item_Sprite === void 0 ? (_reportPossibleCrUseOfItem_Sprite({
              error: Error()
            }), Item_Sprite) : Item_Sprite);

            if (cmp) {
              tree.pushToRoot(cmp, aimPoslc);
              console.log("color: " + color + " aimPoslc " + aimPoslc);
              cmp.init(color);
              callback && callback();
            } // this.ismoving = false;


            (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
              error: Error()
            }), Logic_Game) : Logic_Game).setIsMoving(false);
          };

          var bezier = [v2(startPos.x, startPos.y), controlPoint, v2(aimPos.x, aimPos.y)];
          (_crd && UtilMgr === void 0 ? (_reportPossibleCrUseOfUtilMgr({
            error: Error()
          }), UtilMgr) : UtilMgr).playBezierTween(node, bezier, 1, callBackSp); // tween(node).to(1, { position: aimPos }).call(() => {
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

        afterMove() {
          var layer = (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).getCurLayerIndex();
          var cmp = this.levelNode.getComponentInChildren(_crd && LevelBase === void 0 ? (_reportPossibleCrUseOfLevelBase({
            error: Error()
          }), LevelBase) : LevelBase);
          var bIndexAdd = false;

          if (cmp) {
            bIndexAdd = cmp.checkCurrentLayerIndex(layer);
            var next = cmp.updateLayerIndex(layer);

            if (999 === next) {
              //游戏结束
              this.GameOver(true);
            } else {
              (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
                error: Error()
              }), Logic_Game) : Logic_Game).setCurLayerIndex(next);
              (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
                error: Error()
              }), oops) : oops).message.dispatchEvent((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
                error: Error()
              }), EventName) : EventName).GAME_LAYER_UP, next);
            }
          }

          ;
        } //泡泡移除


        onGetBubbleRemove(color) {
          if ((_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver) return;
          var ball = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).pool.show((_crd && PoolType === void 0 ? (_reportPossibleCrUseOfPoolType({
            error: Error()
          }), PoolType) : PoolType).Item_ShowBall, this.dropRoot, {
            bundleName: 'game'
          });
          var rgbody = ball.getComponent(RigidBody2D);
          rgbody.linearVelocity = v2(random() * 0.5 > 0.5 ? 1 : -1, 0);
          var src = ball.getComponent(_crd && Item_ShowBall === void 0 ? (_reportPossibleCrUseOfItem_ShowBall({
            error: Error()
          }), Item_ShowBall) : Item_ShowBall);
          src == null || src.init(color);
        }
        /**
         * 获取贝塞尔曲线控制点
         */


        getBezierControlPoint(start, end, curveDirection, angle) {
          if (curveDirection === void 0) {
            curveDirection = 'left';
          }

          if (angle === void 0) {
            angle = 25;
          }

          // 确保角度在20-30度范围内
          var clampedAngle = Math.max(20, Math.min(30, angle));
          var angleRadians = clampedAngle * Math.PI / 180; // 计算起点到终点的距离

          var dx = end.x - start.x;
          var dy = end.y - start.y;
          var distance = Math.sqrt(dx * dx + dy * dy); // 计算中点

          var midPoint = v2((start.x + end.x) / 2, (start.y + end.y) / 2); // 计算垂直于起点到终点方向的单位向量

          var length = Math.sqrt(dx * dx + dy * dy);
          var normalVectorX = -dy / length;
          var normalVectorY = dx / length; // 根据曲线方向调整法向量方向

          if (curveDirection === 'right') {
            normalVectorX = -normalVectorX;
            normalVectorY = -normalVectorY;
          } // 根据角度计算控制点距离中点的距离
          // 推导公式：distance = (L/2) / tan(angle/2)，其中L是起点到终点的距离


          var controlPointDistance = distance / 2 / Math.tan(angleRadians / 2); // 计算控制点坐标

          var controlPoint = v2(midPoint.x + normalVectorX * controlPointDistance, midPoint.y + normalVectorY * controlPointDistance);
          return controlPoint;
        }
        /**设置 */


        btnsetting() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.open((_crd && UIID === void 0 ? (_reportPossibleCrUseOfUIID({
            error: Error()
          }), UIID) : UIID).UI_Setting);
        }

        onRestart() {
          this.levelNode.removeAllChildren();
          this.createPrefabNodeAsync("level/level" + 1, 'game').then(node => {
            this.levelNode.addChild(node);
            var src = node.getComponent(_crd && LevelBase === void 0 ? (_reportPossibleCrUseOfLevelBase({
              error: Error()
            }), LevelBase) : LevelBase);
            src.init();
          }); //初始化数据

          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setCurLayerIndex(0);
          var roots = this.elimNode.getComponentsInChildren(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          var commmonSrc = this.commonNode.getComponent(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          roots.forEach(item => {
            item.refresh();
          });
          commmonSrc.refresh();
          var length = this.dropRoot.children.length;

          for (var i = length - 1; i >= 0; i--) {
            var item = this.dropRoot.children[i];
            item.removeFromParent();
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(item);
          }

          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setIsMoving(false);
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver = false;
        }

        onNextLevel() {
          this.levelNode.removeAllChildren();
          this.createPrefabNodeAsync("level/level" + 2, 'game').then(node => {
            this.levelNode.addChild(node);
            var src = node.getComponent(_crd && LevelBase === void 0 ? (_reportPossibleCrUseOfLevelBase({
              error: Error()
            }), LevelBase) : LevelBase);
            src.init();
          }); //初始化数据

          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setCurLayerIndex(0);
          var roots = this.elimNode.getComponentsInChildren(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          var commmonSrc = this.commonNode.getComponent(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          roots.forEach(item => {
            item.refresh();
          });
          commmonSrc.refresh();
          var length = this.dropRoot.children.length;

          for (var i = length - 1; i >= 0; i--) {
            var item = this.dropRoot.children[i];
            item.removeFromParent();
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(item);
          } // this.ismoving = false;


          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).setIsMoving(false);
          (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver = false;
        }

        btnClear() {
          var roots = this.elimNode.getComponentsInChildren(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          var commmonSrc = this.commonNode.getComponent(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          roots.forEach(item => {
            item.refresh();
          });
          commmonSrc.refresh();
          var length = this.dropRoot.children.length;
        }

        initGameState() {
          var roots = this.elimNode.getComponentsInChildren(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          var commmonSrc = this.commonNode.getComponent(_crd && Item_ElimLoc === void 0 ? (_reportPossibleCrUseOfItem_ElimLoc({
            error: Error()
          }), Item_ElimLoc) : Item_ElimLoc);
          roots.forEach(item => {
            item.refresh();
          });
          commmonSrc.refresh();
          var length = this.dropRoot.children.length;

          for (var i = length - 1; i >= 0; i--) {
            var item = this.dropRoot.children[i];
            item.removeFromParent();
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(item);
          }

          this.levelNode.removeAllChildren();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "levelNode", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "elimNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "commonNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "prefabElim", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "prefabSprite", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "dropRoot", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=58c8749e9ce0b277eaf8c15481605010c307a5da.js.map