System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, ecs, VM, TableRoleLevelUp, RoleLevelVM, _dec, _class, _crd, RoleModelLevelComp;

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVM(extras) {
    _reporterNs.report("VM", "../../../../../extensions/oops-plugin-framework/assets/libs/model-view/ViewModel", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTableRoleLevelUp(extras) {
    _reporterNs.report("TableRoleLevelUp", "../../common/table/TableRoleLevelUp", _context.meta, extras);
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
      TableRoleLevelUp = _unresolved_4.TableRoleLevelUp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9e999Ryb6xKXrcsDo+FAe13", "RoleModelLevelComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 15:56:01
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:55:01
       */


      /**
       * 角色等级数据
       * 
       * 实现功能
       * 1、角色等级变化时、获取升级配置表中的生命附加值叠加到角色属性上
       * 
       * 技术分析
       * 1、等级模块直接通过数据访问层的API获取到本地等级配置表数据，通过当前等级匹配到配置表中的等级配置数据
       * 2、获取到的等级配置数据中的生命附加值，叠加到角色战斗属性的等级模块附加值上
       */
      _export("RoleModelLevelComp", RoleModelLevelComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleModelLevel'), _dec(_class = class RoleModelLevelComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        constructor(...args) {
          super(...args);

          /** 下个等级配置 */
          this.rtluNext = new (_crd && TableRoleLevelUp === void 0 ? (_reportPossibleCrUseOfTableRoleLevelUp({
            error: Error()
          }), TableRoleLevelUp) : TableRoleLevelUp)();

          /** 当前等级配置 */
          this.rtluCurrent = new (_crd && TableRoleLevelUp === void 0 ? (_reportPossibleCrUseOfTableRoleLevelUp({
            error: Error()
          }), TableRoleLevelUp) : TableRoleLevelUp)();

          /** 提供 VM 组件使用的数据 */
          this.vm = new RoleLevelVM();
        }

        vmAdd() {
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).add(this.vm, "RoleLevel");
        }

        vmRemove() {
          this.vm.reset();
          (_crd && VM === void 0 ? (_reportPossibleCrUseOfVM({
            error: Error()
          }), VM) : VM).remove("RoleLevel");
        }

        reset() {
          this.vmRemove();
        }

      }) || _class));

      RoleLevelVM = class RoleLevelVM {
        constructor() {
          /** 当前等级 */
          this.lv = 0;

          /** 当前经验 */
          this.exp = 0;

          /** 下级经验 */
          this.expNext = 0;
        }

        reset() {
          this.lv = 0;
          this.exp = 0;
          this.expNext = 0;
        }

      };

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=90f1788f99eb992b911262f57758dd324018f110.js.map