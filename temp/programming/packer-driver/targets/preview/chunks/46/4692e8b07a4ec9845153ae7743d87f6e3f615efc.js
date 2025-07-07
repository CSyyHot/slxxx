System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ecs, VM, RoleNumericMap, _dec, _class, _crd, RoleModelComp;

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVM(extras) {
    _reporterNs.report("VM", "../../../../../extensions/oops-plugin-framework/assets/libs/model-view/ViewModel", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleNumeric(extras) {
    _reporterNs.report("RoleNumeric", "./attribute/RoleNumeric", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleNumericMap(extras) {
    _reporterNs.report("RoleNumericMap", "./attribute/RoleNumericMap", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleAttributeType(extras) {
    _reporterNs.report("RoleAttributeType", "./RoleEnum", _context.meta, extras);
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
      RoleNumericMap = _unresolved_4.RoleNumericMap;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0b313MKJh1LE6DVFdJyex29", "RoleModelComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 15:56:01
       * @LastEditors: dgflash
       * @LastEditTime: 2022-07-25 17:04:37
       */


      /** 
       * 角色属性数据 
       * 
       * 实现功能
       * 1、角色唯一基础数据
       * 2、角色战斗属性数据
       * 3、角色VM组件绑定数据
       * 
       * 技术分析
       * 1、使用ecs.Comp做为数据层的基类，是为了后续业务开发过程中，只要ecs.Entity对象中包含了当前数据组件，就可以通过 ecs.Entity.get(RoleModelComp) 的方式获取对应子模块的数据
       */
      _export("RoleModelComp", RoleModelComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleModel'), _dec(_class = class RoleModelComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        /** 昵称 */
        get name() {
          return this._name;
        }

        set name(value) {
          this._name = value;
          this.vm.name = value;
        }
        /** 动画名资源 */


        constructor() {
          super();

          /** 角色编号 */
          this.id = -1;
          this._name = "";
          this.anim = "model1";

          /** 角色属性 */
          this.attributes = null;

          /** 提供 VM 组件使用的数据 */
          this.vm = {};
          this.attributes = new (_crd && RoleNumericMap === void 0 ? (_reportPossibleCrUseOfRoleNumericMap({
            error: Error()
          }), RoleNumericMap) : RoleNumericMap)(this.vm);
        }

        vmAdd() {
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).add(this.vm, "Role");
        }

        vmRemove() {
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).remove("Role");
        }

        reset() {
          this.vmRemove();
          this.id = -1;
          this.name = "";

          for (var key in this.vm) {
            this.vm[key] = 0;
          }
        }

        toString() {
          console.log("\u3010" + this.name + "\u3011\u7684\u5C5E\u6027\"--------------------------------------------");
          this.attributes.forEach((value, key) => {
            console.log(key, value.value);
          });
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=4692e8b07a4ec9845153ae7743d87f6e3f615efc.js.map