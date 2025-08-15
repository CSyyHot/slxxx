System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, sp, _decorator, AnimatorSpine, RoleAnimatorType, WeaponName, AnimationEventHandler, RoleStateAttack, RoleStateDead, RoleStateHit, _dec, _dec2, _class, _crd, ccclass, property, requireComponent, disallowMultiple, RoleViewAnimator;

  function _reportPossibleCrUseOfAnimatorSpine(extras) {
    _reporterNs.report("AnimatorSpine", "../../../../../extensions/oops-plugin-framework/assets/libs/animator/AnimatorSpine", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimatorStateLogic(extras) {
    _reporterNs.report("AnimatorStateLogic", "../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorStateLogic", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleAnimatorType(extras) {
    _reporterNs.report("RoleAnimatorType", "../model/RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWeaponName(extras) {
    _reporterNs.report("WeaponName", "../model/RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimationEventHandler(extras) {
    _reporterNs.report("AnimationEventHandler", "./animator/AnimationEventHandler", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleStateAttack(extras) {
    _reporterNs.report("RoleStateAttack", "./animator/RoleStateAttack", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleStateDead(extras) {
    _reporterNs.report("RoleStateDead", "./animator/RoleStateDead", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleStateHit(extras) {
    _reporterNs.report("RoleStateHit", "./animator/RoleStateHit", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      sp = _cc.sp;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      AnimatorSpine = _unresolved_2.default;
    }, function (_unresolved_3) {
      RoleAnimatorType = _unresolved_3.RoleAnimatorType;
      WeaponName = _unresolved_3.WeaponName;
    }, function (_unresolved_4) {
      AnimationEventHandler = _unresolved_4.AnimationEventHandler;
    }, function (_unresolved_5) {
      RoleStateAttack = _unresolved_5.RoleStateAttack;
    }, function (_unresolved_6) {
      RoleStateDead = _unresolved_6.RoleStateDead;
    }, function (_unresolved_7) {
      RoleStateHit = _unresolved_7.RoleStateHit;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a1be2AiDydHLZfm1EWsPQ34", "RoleViewAnimator", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-12-29 11:33:59
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:56:45
       */


      __checkObsolete__(['sp', '_decorator']);

      ({
        ccclass,
        property,
        requireComponent,
        disallowMultiple
      } = _decorator);
      /** 
       * 角色SPINE动画控制
       * 
       * 实现功能
       * 1、控制动作变化
       * 2、控制武器变化
       * 3、控制脸的朝向
       */

      _export("RoleViewAnimator", RoleViewAnimator = (_dec = ccclass("RoleViewAnimator"), _dec2 = requireComponent(sp.Skeleton), _dec(_class = disallowMultiple(_class = _dec2(_class = class RoleViewAnimator extends (_crd && AnimatorSpine === void 0 ? (_reportPossibleCrUseOfAnimatorSpine({
        error: Error()
      }), AnimatorSpine) : AnimatorSpine) {
        constructor(...args) {
          super(...args);

          /** 攻击行为完成 */
          this.onAttackComplete = null;

          /** 受击动作完成 */
          this.onHitActionComplete = null;

          /** 角色对象 */
          this.role = null;

          /** 武器动画名 */
          this.weaponAnimName = null;
        }

        start() {
          super.start(); // 动画状态机

          let anim = new (_crd && AnimationEventHandler === void 0 ? (_reportPossibleCrUseOfAnimationEventHandler({
            error: Error()
          }), AnimationEventHandler) : AnimationEventHandler)();
          let asl = new Map();
          asl.set((_crd && RoleAnimatorType === void 0 ? (_reportPossibleCrUseOfRoleAnimatorType({
            error: Error()
          }), RoleAnimatorType) : RoleAnimatorType).Attack, new (_crd && RoleStateAttack === void 0 ? (_reportPossibleCrUseOfRoleStateAttack({
            error: Error()
          }), RoleStateAttack) : RoleStateAttack)(this.role, anim));
          asl.set((_crd && RoleAnimatorType === void 0 ? (_reportPossibleCrUseOfRoleAnimatorType({
            error: Error()
          }), RoleAnimatorType) : RoleAnimatorType).Hurt, new (_crd && RoleStateHit === void 0 ? (_reportPossibleCrUseOfRoleStateHit({
            error: Error()
          }), RoleStateHit) : RoleStateHit)(this.role, anim));
          asl.set((_crd && RoleAnimatorType === void 0 ? (_reportPossibleCrUseOfRoleAnimatorType({
            error: Error()
          }), RoleAnimatorType) : RoleAnimatorType).Dead, new (_crd && RoleStateDead === void 0 ? (_reportPossibleCrUseOfRoleStateDead({
            error: Error()
          }), RoleStateDead) : RoleStateDead)(this.role, anim));
          this.initArgs(asl, anim);
        }
        /** 面象朝左 */


        left() {
          this.node.parent.setScale(1, 1, 1);
        }
        /** 面象朝右 */


        right() {
          this.node.parent.setScale(-1, 1, 1);
        }
        /** 当前动作换职业动画 */


        refresh() {
          // 状态机状态值未变时，不会触发状态变化事件，所以这里直接触发状态变化事件来触发后续流程
          this.onStateChange(this._ac.curState, this._ac.curState);
        }
        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */


        playAnimation(animName, loop) {
          if (animName) {
            this.weaponAnimName = this.getWeaponAnimName();
            var name = `${animName}_${this.weaponAnimName}`;

            this._spine.setAnimation(0, name, loop);
          } else {
            this._spine.clearTrack(0);
          }
        }
        /** 武器动画剪辑名 */


        getWeaponAnimName() {
          var job = this.role.RoleModelJob;
          var weaponAnimName = (_crd && WeaponName === void 0 ? (_reportPossibleCrUseOfWeaponName({
            error: Error()
          }), WeaponName) : WeaponName)[job.weaponType[0]];
          return weaponAnimName;
        }

      }) || _class) || _class) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=7d403c0fd7faa6bb500a3d9d2f786a60667f9b08.js.map