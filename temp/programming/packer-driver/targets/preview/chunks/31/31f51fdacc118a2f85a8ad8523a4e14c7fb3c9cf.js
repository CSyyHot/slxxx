System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, AnimatorStateLogic, RoleStateDead, _crd;

  function _reportPossibleCrUseOfAnimatorStateLogic(extras) {
    _reporterNs.report("AnimatorStateLogic", "../../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorStateLogic", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimationEventHandler(extras) {
    _reporterNs.report("AnimationEventHandler", "./AnimationEventHandler", _context.meta, extras);
  }

  _export("RoleStateDead", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      AnimatorStateLogic = _unresolved_2.AnimatorStateLogic;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9ee6921FUJOyJsXWxCQ1Hz7", "RoleStateDead", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-01-26 16:07:58
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:56:19
       */


      /** 受击状态逻辑 */
      _export("RoleStateDead", RoleStateDead = class RoleStateDead extends (_crd && AnimatorStateLogic === void 0 ? (_reportPossibleCrUseOfAnimatorStateLogic({
        error: Error()
      }), AnimatorStateLogic) : AnimatorStateLogic) {
        constructor(role, anim) {
          super();
          this.role = void 0;
          this.anim = void 0;
          this.role = role;
          this.anim = anim;
          this.anim.addFrameEvent("dead", this.onDead, this);
        }

        onDead() {
          var onHitActionComplete = this.role.RoleView.animator.onHitActionComplete;
          onHitActionComplete && onHitActionComplete();
        }

        onEntry() {}

        onUpdate() {}

        onExit() {}

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=31f51fdacc118a2f85a8ad8523a4e14c7fb3c9cf.js.map