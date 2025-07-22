System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, GameComponent, _dec, _class, _crd, ccclass, property, UI_Setting;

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
    }, function (_unresolved_2) {
      GameComponent = _unresolved_2.GameComponent;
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

      _export("UI_Setting", UI_Setting = (_dec = ccclass('UI_Setting'), _dec(_class = class UI_Setting extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        start() {
          this.setButton();
        }

        update(deltaTime) {}

        btnMusic(btn) {}

        btnEffect(btn) {}

        btnShake(btn) {}

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3a29f6490872d36f080b504096611a8b24cf1c1a.js.map