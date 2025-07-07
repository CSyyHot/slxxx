System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ecs, VM, RoleAttributeType, RoleModelComp, _dec, _class, _crd, RoleModelBaseComp;

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVM(extras) {
    _reporterNs.report("VM", "../../../../../extensions/oops-plugin-framework/assets/libs/model-view/ViewModel", _context.meta, extras);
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
      VM = _unresolved_3.VM;
    }, function (_unresolved_4) {
      RoleAttributeType = _unresolved_4.RoleAttributeType;
    }, function (_unresolved_5) {
      RoleModelComp = _unresolved_5.RoleModelComp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "26768Up8GVNw5SfVX2XclVH", "RoleModelBaseComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 15:56:01
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:54:43
       */


      /**
       * 角色基础属性数据
       * 
       * 实现功能
       * 1、角色初始创建时有随机的基础战斗属性
       * 2、基础战斗属性会独立显示数值
       * 
       * 技术分析
       * 1、RoleModelComp.attributes 中设计了可扩展的角色战斗属性对象，这里分出来一个基础属性对象，是为了生成 VM 组件需要的数据格式，辅助视图层的显示逻辑
       * 2、这样设计用意是不在 RoleModelComp 对象中插入一个针对基础属性的 VM 数据。这里表达在新增需求时，尽量通过增量开发，不影响原有功能。在项目代码越来越多时，不容易因忽略某个点导致出现新问题。
       */
      _export("RoleModelBaseComp", RoleModelBaseComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleModelBase'), _dec(_class = class RoleModelBaseComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        constructor(...args) {
          super(...args);

          /** 提供 VM 组件使用的数据 */
          this.vm = {};

          /** 力量 */
          this._power = 0;

          /** 体质 */
          this._physical = 0;

          /** 敏捷 */
          this._agile = 0;
        }

        get power() {
          return this._power;
        }

        set power(value) {
          this._power = value;
          this.ent.get(_crd && RoleModelComp === void 0 ? (_reportPossibleCrUseOfRoleModelComp({
            error: Error()
          }), RoleModelComp) : RoleModelComp).attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).power).base = value;
          this.vm[(_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).power] = value;
        }

        get physical() {
          return this._physical;
        }

        set physical(value) {
          this._physical = value;
          this.ent.get(_crd && RoleModelComp === void 0 ? (_reportPossibleCrUseOfRoleModelComp({
            error: Error()
          }), RoleModelComp) : RoleModelComp).attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).physical).base = value;
          this.vm[(_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).physical] = value;
        }

        get agile() {
          return this._agile;
        }

        set agile(value) {
          this._agile = value;
          this.ent.get(_crd && RoleModelComp === void 0 ? (_reportPossibleCrUseOfRoleModelComp({
            error: Error()
          }), RoleModelComp) : RoleModelComp).attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).agile).base = value;
          this.vm[(_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).agile] = value;
        }

        vmAdd() {
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).add(this.vm, "RoleBase");
        }

        vmRemove() {
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).remove("RoleBase");
        }

        reset() {
          this.vmRemove();

          for (var key in this.vm) {
            this.vm[key] = 0;
          }
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6beee4f27b148a8c286a134c1332aae98f9d9fb5.js.map