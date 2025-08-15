System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, AnimatorStateLogic, RoleStateAttack, _crd;

  function _reportPossibleCrUseOfAnimatorStateLogic(extras) {
    _reporterNs.report("AnimatorStateLogic", "../../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorStateLogic", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimationEventHandler(extras) {
    _reporterNs.report("AnimationEventHandler", "./AnimationEventHandler", _context.meta, extras);
  }

  _export("RoleStateAttack", void 0);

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

      _cclegacy._RF.push({}, "f4792dE0/lNSY7msDRYmNIF", "RoleStateAttack", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-09-01 15:19:04
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:56:14
       */


      /** 攻击状态逻辑 */
      _export("RoleStateAttack", RoleStateAttack = class RoleStateAttack extends (_crd && AnimatorStateLogic === void 0 ? (_reportPossibleCrUseOfAnimatorStateLogic({
        error: Error()
      }), AnimatorStateLogic) : AnimatorStateLogic) {
        constructor(role, anim) {
          super();
          this.role = void 0;
          this.anim = void 0;
          this.role = role;
          this.anim = anim;
          this.anim.addFrameEvent("attack", this.onAttack, this);
        }

        onAttack() {
          var onAttackComplete = this.role.RoleView.animator.onAttackComplete;
          onAttackComplete && onAttackComplete();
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
//# sourceMappingURL=e6ad65fa411ca6f007ba8a6f5c02575a0aa9234e.js.map