System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, ElimLocColor, Enum, Node, Vec3, GameComponent, Item_Sprite, tween, oops, EventName, Logic_Game, _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, inspector, ElimLocType, Item_ElimLoc;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfElimLocColor(extras) {
    _reporterNs.report("ElimLocColor", "../../common/GameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_Sprite(extras) {
    _reporterNs.report("Item_Sprite", "./Item_Sprite", _context.meta, extras);
  }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "db://oops-framework/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventName(extras) {
    _reporterNs.report("EventName", "../../common/EventName", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLogic_Game(extras) {
    _reporterNs.report("Logic_Game", "../logic/Logic_game", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Enum = _cc.Enum;
      Node = _cc.Node;
      Vec3 = _cc.Vec3;
      tween = _cc.tween;
    }, function (_unresolved_2) {
      ElimLocColor = _unresolved_2.ElimLocColor;
    }, function (_unresolved_3) {
      GameComponent = _unresolved_3.GameComponent;
    }, function (_unresolved_4) {
      Item_Sprite = _unresolved_4.default;
    }, function (_unresolved_5) {
      oops = _unresolved_5.oops;
    }, function (_unresolved_6) {
      EventName = _unresolved_6.default;
    }, function (_unresolved_7) {
      Logic_Game = _unresolved_7.default;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "043baSnJBpH3Zq4UcRsFByZ", "Item_ElimLoc", undefined);

      __checkObsolete__(['_decorator', 'Tween']);

      __checkObsolete__(['Component']);

      __checkObsolete__(['Enum']);

      __checkObsolete__(['Vec2']);

      __checkObsolete__(['v2', 'Node', 'Color']);

      __checkObsolete__(['Vec3']);

      __checkObsolete__(['v3']);

      __checkObsolete__(['tween']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("ElimLocType", ElimLocType = /*#__PURE__*/function (ElimLocType) {
        ElimLocType[ElimLocType["lock"] = 0] = "lock";
        ElimLocType[ElimLocType["unlock"] = 1] = "unlock";
        ElimLocType[ElimLocType["common"] = 2] = "common";
        return ElimLocType;
      }({}));

      _export("default", Item_ElimLoc = (_dec = property({
        type: Number,
        displayName: "序号"
      }), _dec2 = property({
        type: Enum(ElimLocType),
        displayName: "消除类型",
        tooltip: "消除类型"
      }), _dec3 = property(Node), _dec4 = property(Node), ccclass(_class = (_class2 = class Item_ElimLoc extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor(...args) {
          super(...args);
          this.m_color = (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor).None;
          this.m_colorList = [];
          this.m_spList = [];
          this.m_Tween = null;

          _initializerDefineProperty(this, "m_index", _descriptor, this);

          _initializerDefineProperty(this, "type", _descriptor2, this);

          //消除点
          _initializerDefineProperty(this, "root", _descriptor3, this);

          //收集点
          _initializerDefineProperty(this, "locationNode", _descriptor4, this);

          this.colisiontime = 0.3;
        }

        get color() {
          return this.m_color;
        }

        set color(value) {
          this.m_color = value;
        }

        init() {
          this.m_colorList = [];
        }

        onLoad() {
          let enumValue = Object.values(_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor);
          this.color = enumValue[Math.floor(Math.random() * enumValue.length)]; // this.setNodeColor(color);
        }

        pushToRoot(i_sp, location) {
          // this.m_Tween && this.m_Tween.stop();
          this.root.addChild(i_sp.node);
          i_sp.node.setPosition(location);
          if ((_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game)._isOver) return;

          if (this.type == ElimLocType.common) {
            this._playCommonCollision();
          } else if (this.root.children.length >= 2) {
            this._playCollision(this.m_colorList[0]);

            console.log(`清空 ${this.m_index}消除点`);
            this.m_colorList = []; //清空
          }
        }

        pushCorlor(color) {
          let noneIndex = this.m_colorList.indexOf((_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor).None);

          if (noneIndex != -1) {
            this.m_colorList[noneIndex] = color;
            return noneIndex + 1;
          } else {
            this.m_colorList.push(color);
            return this.m_colorList.length;
          }
        }

        checkCanEngergy(color) {
          let sublist = this.m_colorList.filter(value => {
            return value != (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
              error: Error()
            }), ElimLocColor) : ElimLocColor).None;
          });
          let isFull = sublist.length >= this.locationNode.children.length;
          if (isFull) return false;

          if (this.type == ElimLocType.unlock) {
            if (this.m_colorList.indexOf(color) != -1) {
              return true;
            }
          } else if (this.type == ElimLocType.common) {
            if (this.m_colorList.indexOf(color) != -1) {
              return true;
            }
          }
        }

        checkCanMove(sp) {
          let sublist = this.m_colorList.filter(value => {
            return value != (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
              error: Error()
            }), ElimLocColor) : ElimLocColor).None;
          });
          let isFull = sublist.length >= this.locationNode.children.length;

          if (this.m_colorList.length <= 0) {
            console.log(`检查${this.m_index}无精灵，可以起飞。目标颜色位${sp.color}`);
            return true;
          }

          let color = this.m_colorList[0];

          if (this.type == ElimLocType.unlock) {
            if (this.root.children.length >= this.locationNode.children.length || isFull) {
              console.log(`检查${this.m_index}已满，不可以起飞。目标颜色位${sp.color}`);
              return false;
            }

            if (color == sp.color) {
              console.log(`检查${this.m_index}可以起飞。目标颜色位${sp.color}`);
              return true;
            }
          } else if (this.type == ElimLocType.common && !isFull) {
            console.log(`检查${this.m_index}公共结点。目标颜色位${sp.color}，可以起飞`);
            return true;
          }

          return false;
        }

        getNowLocation() {
          let num = this.m_colorList.length; //公共结点先判断有没有消除掉的空位

          if (this.type == ElimLocType.common) {
            let noneIndex = this.m_colorList.indexOf((_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
              error: Error()
            }), ElimLocColor) : ElimLocColor).None);

            if (noneIndex != -1) {
              num = noneIndex + 1;
            }
          }

          console.log(`获取${this.m_index}位置 ${num}`);
          let node = this.locationNode.getChildByName(num.toString());
          let location = new Vec3();

          if (node) {
            location = node.position;
          } else {
            location = Vec3.ZERO;
          }

          return location;
        }

        refresh() {
          this.m_colorList = [];

          for (let i = this.root.children.length - 1; i >= 0; i--) {
            let child = this.root.children[i]; // 先从父节点移除

            child.removeFromParent(); // 如果有对象池，回收到对象池

            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(child); // 或者直接销毁
            // child.destroy();
          }
        }

        getLocationForIndex(index) {
          let node = this.locationNode.getChildByName(index.toString());
          let location = new Vec3();

          if (node) {
            location = node.position;
          } else {
            location = Vec3.ZERO;
          }

          return location;
        }

        setNodeColor(color) {}

        //播放两个精灵相撞
        _playCollision(color) {
          console.log('playCollision'); //寻找两个精灵的中心点
          //播放动画 

          let sp1 = this.root.children[0];
          let sp2 = this.root.children[1];
          let center1 = sp1.getPosition();
          let center2 = sp2.getPosition();
          let center = center1.add(center2).divide3f(2, 2, 1); //divideScalar(2);

          this.m_Tween = tween(this.node).parallel(tween(sp1).delay(1).to(this.colisiontime, {
            position: center
          }).start(), tween(sp2).delay(1).to(this.colisiontime, {
            position: center
          }).start()).call(() => {
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).message.dispatchEvent((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_BUBBLE_REMOVE, color);
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(sp1);
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).pool.put(sp2);
          }).start(); // this.scheduleOnce(() => {
          //     //消除一个
          //     oops.message.dispatchEvent(EventName.GAME_BUBBLE_REMOVE, color);
          //     oops.pool.put(sp1);
          //     oops.pool.put(sp2);
          // }, 1 + this.colisiontime);
        }

        _playCommonCollision() {
          //找到两个相同颜色的子结点相撞
          let pairs = this._findSameColor();

          if (pairs.length > 0) {
            pairs.forEach(([item1, item2]) => {
              let color = item1.color;
              let index1 = this.m_colorList.indexOf(color);
              let index2 = this.m_colorList.indexOf(color, index1 + 1);

              if (index1 != -1 && index2 != -1) {
                this.m_colorList[index1] = (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
                  error: Error()
                }), ElimLocColor) : ElimLocColor).None;
                this.m_colorList[index2] = (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
                  error: Error()
                }), ElimLocColor) : ElimLocColor).None;
                let sp1 = item1.node;
                let sp2 = item2.node;
                let center1 = sp1.getPosition();
                let center2 = sp2.getPosition();
                let center = center1.add(center2).divide3f(2, 2, 1); //divideScalar(2);

                this.m_Tween = tween(this.node).parallel(tween(sp1).delay(1).to(this.colisiontime, {
                  position: center
                }).start(), tween(sp2).delay(1).to(this.colisiontime, {
                  position: center
                }).start()).call(() => {
                  (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
                    error: Error()
                  }), oops) : oops).message.dispatchEvent((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
                    error: Error()
                  }), EventName) : EventName).GAME_BUBBLE_REMOVE, color);
                  (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
                    error: Error()
                  }), oops) : oops).pool.put(sp1);
                  (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
                    error: Error()
                  }), oops) : oops).pool.put(sp2);
                }).start(); // this.m_colorList.splice(index1, 1);
                // this.m_colorList.splice(index2, 1);
              }
            });
          }
        }

        _findSameColor() {
          let all = this.root.getComponentsInChildren(_crd && Item_Sprite === void 0 ? (_reportPossibleCrUseOfItem_Sprite({
            error: Error()
          }), Item_Sprite) : Item_Sprite);
          const colorGroups = all.reduce((groups, item) => {
            const color = item.color;

            if (!groups[color]) {
              groups[color] = [];
            }

            groups[color].push(item);
            return groups;
          }, {});
          const result = [];
          Object.values(colorGroups).forEach(group => {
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

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "m_index", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 0;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "type", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return ElimLocType.common;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "root", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return new Node();
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "locationNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return new Node();
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=70875da124055c16e554c570251b0b4cff34d9b8.js.map