System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, ElimLocColor, GameComponent, Sprite, _dec, _class, _class2, _descriptor, _crd, ccclass, property, inspector, Item_Sprite;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfElimLocColor(extras) {
    _reporterNs.report("ElimLocColor", "../../common/GameConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "../../../../extensions/oops-plugin-framework/assets/module/common/GameComponent", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Sprite = _cc.Sprite;
    }, function (_unresolved_2) {
      ElimLocColor = _unresolved_2.ElimLocColor;
    }, function (_unresolved_3) {
      GameComponent = _unresolved_3.GameComponent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "5b919Un9yhGubdJOT2/WROn", "Item_Sprite", undefined);

      __checkObsolete__(['_decorator']);

      __checkObsolete__(['Component']);

      __checkObsolete__(['SpriteFrame']);

      __checkObsolete__(['Sprite']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", Item_Sprite = (_dec = property(Sprite), ccclass(_class = (_class2 = class Item_Sprite extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "sp_Img", _descriptor, this);

          this._color = (_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor).None;
        }

        get color() {
          return this._color;
        }

        set color(value) {
          this._color = value;
        }

        onLoad() {
          var enumValue = Object.values(_crd && ElimLocColor === void 0 ? (_reportPossibleCrUseOfElimLocColor({
            error: Error()
          }), ElimLocColor) : ElimLocColor);
          this.color = enumValue[Math.floor(Math.random() * enumValue.length)];
          this.setSprite(this.sp_Img, "img/sprites/" + this.color + "/spriteFrame", 'game');
          console.log(' == >2');
        }

        start() {
          // let res = this.getRes(`img/sprites/${this.color}`,SpriteFrame,'game');
          // this.sp_Img.spriteFrame = res;
          console.log(' == >3');
        }

        init(value) {
          this.color = value;
          this.setSprite(this.sp_Img, "img/sprites/" + this.color + "/spriteFrame", 'game');
          console.log(' == >1');
        } // update (dt) {}


      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "sp_Img", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Sprite();
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=1cf19e87bf9ba6e307c2952cc9ee5ffcc57865d2.js.map