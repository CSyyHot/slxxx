System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, _dec, _class, _class2, _descriptor, _crd, ccclass, property, inspector, LevelBase;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Node = _cc.Node;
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

      _export("default", LevelBase = (_dec = property(Node), ccclass(_class = (_class2 = class LevelBase extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "node_BubbleRoot", _descriptor, this);
        }

        onLoad() {}

        start() {}

        init() {}

        _initlayer() {
          var children = this.node_BubbleRoot.children;

          for (var i = 0; i < children.length; i++) {
            this._initBubble(i);
          }
        }

        _initBubble(layer) {}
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
          return new Node();
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=e23342768ec3ffcc4bfce6ec12e07bb77d9babb0.js.map