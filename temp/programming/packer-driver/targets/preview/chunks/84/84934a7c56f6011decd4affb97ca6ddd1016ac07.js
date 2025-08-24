System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Node, Item_bubble, Item_Sprite, oops, ElimLocColor, Logic_Game, GameComponent, _dec, _class, _class2, _descriptor, _crd, ccclass, property, inspector, LevelBase;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfItem_bubble(extras) {
    _reporterNs.report("Item_bubble", "../item/Item_bubble", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItem_Sprite(extras) {
    _reporterNs.report("Item_Sprite", "../item/Item_Sprite", _context.meta, extras);
  }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "db://oops-framework/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfElimLocColor(extras) {
    _reporterNs.report("ElimLocColor", "../../common/GameConfig", _context.meta, extras);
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
      _decorator = _cc._decorator;
      Node = _cc.Node;
    }, function (_unresolved_2) {
      Item_bubble = _unresolved_2.default;
    }, function (_unresolved_3) {
      Item_Sprite = _unresolved_3.default;
    }, function (_unresolved_4) {
      oops = _unresolved_4.oops;
    }, function (_unresolved_5) {
      ElimLocColor = _unresolved_5.ElimLocColor;
    }, function (_unresolved_6) {
      Logic_Game = _unresolved_6.default;
    }, function (_unresolved_7) {
      GameComponent = _unresolved_7.GameComponent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f5f1dkr9P5Mtq6zZfnDcZWk", "LevelBase", undefined);

      __checkObsolete__(['_decorator']);

      __checkObsolete__(['Component', 'Node']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", LevelBase = (_dec = property(Node), ccclass(_class = (_class2 = class LevelBase extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "node_BubbleRoot", _descriptor, this);

          this._totalLayer = 0;
          //只显示当前层级以下的泡泡
          this._currentShowLayer = 3;
        }

        get totalLayer() {
          return this._totalLayer;
        }

        set totalLayer(value) {
          this._totalLayer = value;
        }

        onLoad() {}

        start() {}

        init() {
          var allSp = this.node.getComponentsInChildren(_crd && Item_Sprite === void 0 ? (_reportPossibleCrUseOfItem_Sprite({
            error: Error()
          }), Item_Sprite) : Item_Sprite);
          var size = allSp.length;

          if (size % 2 != 0) {
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).gui.toast("\u8BF7\u8BBE\u7F6E\u6574\u6570\u4E2A\u6CE1\u6CE1 , \u5F53\u524D\u6CE1\u6CE1\u4E3A" + size + "\u4E2A");
          }

          var allColor = [];

          for (var i = 0; i < size / 2; i++) {
            var enumValue = Object.values(_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
              error: Error()
            }), ElimLocColor) : ElimLocColor);
            enumValue.splice(0, 1);
            var random = enumValue[Math.floor(Math.random() * enumValue.length)];
            allColor.push(random);
          } //allcolor复制自身


          allColor = allColor.concat(allColor);
          allColor = (_crd && Logic_Game === void 0 ? (_reportPossibleCrUseOfLogic_Game({
            error: Error()
          }), Logic_Game) : Logic_Game).shuffleColors(allColor);

          for (var _i = 0; _i < allSp.length; _i++) {
            allSp[_i].init(allColor[_i]);
          }

          this._initlayer();
        } // 初始化气泡层


        _initlayer() {
          var children = this.node_BubbleRoot.children;
          this.totalLayer = children.length;

          for (var i = 0; i < children.length; i++) {
            this._initBubble(i);
          }
        }

        _initBubble(layer) {
          var layerRoot = this.node_BubbleRoot.getChildByName("" + layer);
          var children = layerRoot == null ? void 0 : layerRoot.children;
          children == null || children.forEach((child, index) => {
            var cmp = child.getComponent(_crd && Item_bubble === void 0 ? (_reportPossibleCrUseOfItem_bubble({
              error: Error()
            }), Item_bubble) : Item_bubble);
            cmp && (cmp.layer = layer);
            cmp.init();
          });
          var show = layer < this._currentShowLayer;
          layerRoot.active = show;
        }
        /**
         * 检测当前层级是否还有泡泡
         * @param index 当前层级
         * @returns false 表示当前层级没有泡泡 true 表示当前层级有泡泡
         */


        checkCurrentLayerIndex(index) {
          var layerRoot = this.node_BubbleRoot.getChildByName("" + index);

          if (layerRoot && layerRoot.children.length > 0) {
            return true;
          }

          return false;
        }
        /**
         * 更新当前层级的泡泡
         * @param index 当前层级
         */


        updateLayerIndex(index) {
          //判断当前层级是否还有泡泡，有则返回当前层级，没有则返回下一层级的泡泡， 再判断index + 1是不是最终层
          if (this.checkCurrentLayerIndex(index)) {
            return index;
          } else {
            if (index + 1 < this.totalLayer) {
              var layerRoot = this.node_BubbleRoot.getChildByName("" + (index + 1));
              layerRoot.active = true;
              return index + 1;
            } else {
              return 999;
            }
          }
        }
        /**
         * @returns 返回泡泡的根节点
         */


        getBubbleRoot() {
          return this.node_BubbleRoot;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "node_BubbleRoot", [_dec], {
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
//# sourceMappingURL=84934a7c56f6011decd4affb97ca6ddd1016ac07.js.map