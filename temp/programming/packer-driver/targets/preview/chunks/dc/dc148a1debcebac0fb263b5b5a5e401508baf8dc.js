System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Sprite, tween, UIOpacity, _decorator, Node, Color, ElimLocColor, v3, EventName, oops, Logic_Game, GameComponent, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, inspector, Item_bubble;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfElimLocColor(extras) {
    _reporterNs.report("ElimLocColor", "../../common/GameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventName(extras) {
    _reporterNs.report("EventName", "../../common/EventName", _context.meta, extras);
  }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLogic_Game(extras) {
    _reporterNs.report("Logic_Game", "../logic/Logic_game", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "db://oops-framework/module/common/GameComponent", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Sprite = _cc.Sprite;
      tween = _cc.tween;
      UIOpacity = _cc.UIOpacity;
      _decorator = _cc._decorator;
      Node = _cc.Node;
      Color = _cc.Color;
      v3 = _cc.v3;
    }, function (_unresolved_2) {
      ElimLocColor = _unresolved_2.ElimLocColor;
    }, function (_unresolved_3) {
      EventName = _unresolved_3.default;
    }, function (_unresolved_4) {
      oops = _unresolved_4.oops;
    }, function (_unresolved_5) {
      Logic_Game = _unresolved_5.default;
    }, function (_unresolved_6) {
      GameComponent = _unresolved_6.GameComponent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "62262EZlSxNC4qfyQSLPeOZ", "Item_bubble", undefined);

      __checkObsolete__(['Sprite', 'tween', 'UIOpacity']);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Color']);

      __checkObsolete__(['v3']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", Item_bubble = (_dec = property(Node), _dec2 = property(Node), ccclass(_class = (_class2 = class Item_bubble extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);

          //气泡
          _initializerDefineProperty(this, "NodeMask", _descriptor, this);

          //精灵根节点
          _initializerDefineProperty(this, "NodeSpRoot", _descriptor2, this);

          this._layer = 0;
          this._color = (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor).None;
        }

        get layer() {
          return this._layer;
        }

        set layer(value) {
          this._layer = value;
        }

        get color() {
          return this._color;
        }

        set color(value) {
          this._color = value;
        }

        onLoad() {
          this.node.on(Node.EventType.TOUCH_END, this._onClickBubble, this); // this.color = Math.floor(Math.random() * ElimLocColor.Max);

          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.on((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
            error: Error()
          }), EventName) : EventName).GAME_LAYER_UP, this.onHandler, this);
        }

        init() {
          this._refreshLayer();
        }

        onDestroy() {
          this.node.off(Node.EventType.TOUCH_END, this._onClickBubble, this);
        }

        onHandler(event, arg) {
          switch (event) {
            case (_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_LAYER_UP:
              this._refreshLayer();

              break;
          }
        } //点击泡泡事件


        _onClickBubble() {
          if ((_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).getIsMoving()) return;
          if ((_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).getCurLayerIndex() != this.layer) return;
          var opc = this.NodeMask.getComponent(UIOpacity);
          tween(this.NodeMask).to(0.2, {
            scale: v3(1.5, 1.5, 1.5)
          }).call(() => {
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).message.dispatchEvent((_crd && EventName === void 0 ? (_reportPossibleCrUseOfEventName({
              error: Error()
            }), EventName) : EventName).GAME_BUBBLE_BOOM, this);
          }).start();
          tween(opc).to(0.2, {
            opacity: 0
          }).start();
        } //获取泡泡根节点


        getBubbleRoot() {
          return this.NodeSpRoot;
        }

        remove() {
          this.node.removeFromParent();
        }

        _refreshLayer() {
          var opc = this.node.getComponent(UIOpacity);
          var bTop = (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).getCurLayerIndex() == this.layer;
          this.NodeMask.getComponent(Sprite).color = bTop ? Color.GREEN : Color.RED;
          opc.opacity = bTop ? 255 : 0.5 * 255;
        } // update (dt) {}


      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "NodeMask", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "NodeSpRoot", [_dec2], {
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
//# sourceMappingURL=dc148a1debcebac0fb263b5b5a5e401508baf8dc.js.map