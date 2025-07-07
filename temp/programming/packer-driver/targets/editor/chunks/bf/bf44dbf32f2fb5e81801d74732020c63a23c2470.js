System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ecs, TableRoleJob, RoleAttributeType, RoleModelComp, _dec, _class, _crd, RoleModelJobComp;

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTableRoleJob(extras) {
    _reporterNs.report("TableRoleJob", "../../common/table/TableRoleJob", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleAttributeType(extras) {
    _reporterNs.report("RoleAttributeType", "./RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelComp(extras) {
    _reporterNs.report("RoleModelComp", "./RoleModelComp", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      ecs = _unresolved_2.ecs;
    }, function (_unresolved_3) {
      TableRoleJob = _unresolved_3.TableRoleJob;
    }, function (_unresolved_4) {
      RoleAttributeType = _unresolved_4.RoleAttributeType;
    }, function (_unresolved_5) {
      RoleModelComp = _unresolved_5.RoleModelComp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "6414fy1WmVLuaszw7+aE64/", "RoleModelJobComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-24 10:04:56
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:54:52
       */


      /** 
       * 角色职业数据 
       * 
       * 实现功能
       * 1、影响角色力量、敏捷战斗属性
       * 2、影响角色动画武器
       */
      _export("RoleModelJobComp", RoleModelJobComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleModelJob'), _dec(_class = class RoleModelJobComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        constructor(...args) {
          super(...args);
          this.table = new (_crd && TableRoleJob === void 0 ? (_reportPossibleCrUseOfTableRoleJob({
            error: Error()
          }), TableRoleJob) : TableRoleJob)();

          /** 职业编号编号 */
          this._id = -1;
        }

        get id() {
          return this._id;
        }

        set id(value) {
          this.table.init(value);
          this._id = value;
          var attributes = this.ent.get(_crd && RoleModelComp === void 0 ? (_reportPossibleCrUseOfRoleModelComp({
            error: Error()
          }), RoleModelComp) : RoleModelComp).attributes;
          attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).power).job = this.power;
          attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).agile).job = this.agile;
        }
        /** 职业名 */


        get armsName() {
          return this.table.armsName;
        }
        /** 力量 */


        get power() {
          return this.table.power;
        }
        /** 敏捷 */


        get agile() {
          return this.table.agile;
        }
        /** 武器类型 */


        get weaponType() {
          return this.table.weaponType;
        }

        reset() {
          this._id = -1;
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=bf44dbf32f2fb5e81801d74732020c63a23c2470.js.map