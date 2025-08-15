System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ecs, RoleAttributeType, RoleModelLevelComp, _dec, _class, _dec2, _class3, _crd, RoleUpgradeComp, RoleUpgradeSystem;

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleAttributeType(extras) {
    _reporterNs.report("RoleAttributeType", "../model/RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelLevelComp(extras) {
    _reporterNs.report("RoleModelLevelComp", "../model/RoleModelLevelComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../Role", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      ecs = _unresolved_2.ecs;
    }, function (_unresolved_3) {
      RoleAttributeType = _unresolved_3.RoleAttributeType;
    }, function (_unresolved_4) {
      RoleModelLevelComp = _unresolved_4.RoleModelLevelComp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7750bmim9xAjqAgrvhP5she", "RoleUpgrade", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-06-02 09:38:48
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:55:46
       */


      /**
       * 角色升级
       */
      _export("RoleUpgradeComp", RoleUpgradeComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleUpgrade'), _dec(_class = class RoleUpgradeComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        constructor(...args) {
          super(...args);

          /** 当前等级 */
          this.lv = 0;
        }

        reset() {
          this.lv = 0;
        }

      }) || _class));

      _export("RoleUpgradeSystem", RoleUpgradeSystem = (_dec2 = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('Role'), _dec2(_class3 = class RoleUpgradeSystem extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).ComblockSystem {
        filter() {
          return (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
            error: Error()
          }), ecs) : ecs).allOf(RoleUpgradeComp, _crd && RoleModelLevelComp === void 0 ? (_reportPossibleCrUseOfRoleModelLevelComp({
            error: Error()
          }), RoleModelLevelComp) : RoleModelLevelComp);
        }

        entityEnter(e) {
          let rm = e.RoleModel;
          let rlm = e.RoleModelLevel;
          let ru = e.RoleUpgrade;
          if (ru.lv == 0) rlm.vm.lv++; // 提升一级
          else rlm.vm.lv = ru.lv; // 设置等级
          // 当前等级配置

          rlm.rtluCurrent.init(rlm.vm.lv); // 等级附加属性

          rm.attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).hp).level = rlm.rtluCurrent.hp; // 下个等级配置

          rlm.rtluNext.init(rlm.vm.lv + 1);
          rlm.vm.expNext = rlm.rtluNext.needexp;
          e.remove(RoleUpgradeComp);
        }

      }) || _class3));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=dbf6b802f2c4b0180e922187d712e44e333dbe7b.js.map