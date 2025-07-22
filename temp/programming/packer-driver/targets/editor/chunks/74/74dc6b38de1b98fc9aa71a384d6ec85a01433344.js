System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, AnimatorStateLogic, RoleStateHit, _crd;

  function _reportPossibleCrUseOfAnimatorStateLogic(extras) {
    _reporterNs.report("AnimatorStateLogic", "../../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorStateLogic", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimationEventHandler(extras) {
    _reporterNs.report("AnimationEventHandler", "./AnimationEventHandler", _context.meta, extras);
  }

  _export("RoleStateHit", void 0);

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

      _cclegacy._RF.push({}, "ea68b0h5RhMXJJQkkMM4LdM", "RoleStateHit", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-09-01 15:19:04
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:56:35
       */


      /** 受击状态逻辑 */
      _export("RoleStateHit", RoleStateHit = class RoleStateHit extends (_crd && AnimatorStateLogic === void 0 ? (_reportPossibleCrUseOfAnimatorStateLogic({
        error: Error()
      }), AnimatorStateLogic) : AnimatorStateLogic) {
        constructor(role, anim) {
          super();
          this.role = void 0;
          this.anim = void 0;
          this.role = role;
          this.anim = anim;
        }

        onEntry() {}

        onUpdate() {}

        onExit() {
          var onHitActionComplete = this.role.RoleView.animator.onHitActionComplete;
          onHitActionComplete && onHitActionComplete();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=74dc6b38de1b98fc9aa71a384d6ec85a01433344.js.map