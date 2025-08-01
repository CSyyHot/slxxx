System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Button, _decorator, oops, GameComponent, Local_Key, _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, UI_Setting;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "db://oops-framework/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "db://oops-framework/module/common/GameComponent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLocal_Key(extras) {
    _reporterNs.report("Local_Key", "../common/GameConfig", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Button = _cc.Button;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      GameComponent = _unresolved_3.GameComponent;
    }, function (_unresolved_4) {
      Local_Key = _unresolved_4.Local_Key;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "61a46liRqZO5KzIQthElh+v", "UI_Setting", undefined);

      __checkObsolete__(['Button']);

      __checkObsolete__(['_decorator', 'Component', 'Node']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("UI_Setting", UI_Setting = (_dec = ccclass('UI_Setting'), _dec2 = property(Button), _dec3 = property(Button), _dec4 = property(Button), _dec(_class = (_class2 = class UI_Setting extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "musicBtn", _descriptor, this);

          _initializerDefineProperty(this, "effectBtn", _descriptor2, this);

          _initializerDefineProperty(this, "shakeBtn", _descriptor3, this);

          this._openMusic = true;
          this._openEffect = true;
          this._openShake = true;
          this.shakeKey = "game_shake";
        }

        start() {
          this.setButton();
          this.refreshButtonState();
        }

        update(deltaTime) {}

        btnMusic(btn) {
          this._openMusic = !this._openMusic;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.switchMusic = this._openMusic;
          this.setBtnSwith(btn, this._openMusic);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.save();
        }

        btnEffect(btn) {
          this._openEffect = !this._openEffect;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.switchEffect = this._openEffect;
          this.setBtnSwith(btn, this._openEffect);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.save();
        }

        btnShake(btn) {
          this._openShake = !this._openShake;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).storage.set((_crd && Local_Key === void 0 ? (_reportPossibleCrUseOfLocal_Key({
            error: Error()
          }), Local_Key) : Local_Key).bLocal_Shake, this._openShake);
          this.setBtnSwith(btn, this._openShake);
        }
        /**
         * 刷新按钮状态
         */


        refreshButtonState() {
          this._openMusic = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.switchMusic;
          this._openEffect = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.switchEffect;
          this._openShake = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).storage.getBoolean((_crd && Local_Key === void 0 ? (_reportPossibleCrUseOfLocal_Key({
            error: Error()
          }), Local_Key) : Local_Key).bLocal_Shake);
          this.setBtnSwith(this.musicBtn, this._openMusic);
          this.setBtnSwith(this.effectBtn, this._openEffect);
          this.setBtnSwith(this.shakeBtn, this._openShake);
        }
        /**
         * 设置按钮
         */


        setBtnSwith(btn, open) {
          btn.node.getChildByName("on").active = open;
          btn.node.getChildByName("off").active = !open;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "musicBtn", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "effectBtn", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "shakeBtn", [_dec4], {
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
//# sourceMappingURL=3a29f6490872d36f080b504096611a8b24cf1c1a.js.map