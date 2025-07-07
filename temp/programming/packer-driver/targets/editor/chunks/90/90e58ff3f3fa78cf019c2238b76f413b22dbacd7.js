System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, oops, ecs, RoleModelJobComp, RoleEvent, _dec, _class, _dec2, _class3, _crd, RoleChangeJobComp, RoleChangeJobSystem;

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelJobComp(extras) {
    _reporterNs.report("RoleModelJobComp", "../model/RoleModelJobComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleEvent(extras) {
    _reporterNs.report("RoleEvent", "../RoleEvent", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      ecs = _unresolved_3.ecs;
    }, function (_unresolved_4) {
      RoleModelJobComp = _unresolved_4.RoleModelJobComp;
    }, function (_unresolved_5) {
      RoleEvent = _unresolved_5.RoleEvent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7ab8aezTB1GUIE0zFSbG9gU", "RoleChangeJob", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-01-25 17:49:26
       * @LastEditors: dgflash
       * @LastEditTime: 2022-07-21 16:49:00
       */


      /**
       * 角色转职
       * 
       * 实现功能
       * 1、修改角色职业子模块的职业数据
       * 2、自动通过战斗属性框架更新角色战斗属性多模块的叠加值
       * 3、切换角色动画的职业武器
       * 
       * 技术分析
       * 1、使用ecs.Comp做为业务输入参数的接口，可理解为一个对象成员方法接收了方法参数，通过ecs框架的特点，ecs.System 系统会监控自己关注的数据组件变化后，做对应的业务处理
       * 2、在角色实体上添加职业切换组件时触发业务逻辑的处理，完成后从角色实体上移除业务组件完成业务的生命周期。
       */
      _export("RoleChangeJobComp", RoleChangeJobComp = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleChangeJob'), _dec(_class = class RoleChangeJobComp extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Comp {
        constructor(...args) {
          super(...args);

          /** 职业编号 */
          this.jobId = -1;
        }

        reset() {
          this.jobId = -1;
        }

      }) || _class));

      _export("RoleChangeJobSystem", RoleChangeJobSystem = (_dec2 = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('Role'), _dec2(_class3 = class RoleChangeJobSystem extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).ComblockSystem {
        filter() {
          return (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
            error: Error()
          }), ecs) : ecs).allOf(RoleChangeJobComp, _crd && RoleModelJobComp === void 0 ? (_reportPossibleCrUseOfRoleModelJobComp({
            error: Error()
          }), RoleModelJobComp) : RoleModelJobComp);
        }

        entityEnter(e) {
          // 数值更新
          e.RoleModelJob.id = e.RoleChangeJob.jobId; // 转职事件，通知视图层逻辑刷新界面效果，实现两层逻辑分离

          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).message.dispatchEvent((_crd && RoleEvent === void 0 ? (_reportPossibleCrUseOfRoleEvent({
            error: Error()
          }), RoleEvent) : RoleEvent).ChangeJob);
          e.remove(RoleChangeJobComp);
        }

      }) || _class3));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=90e58ff3f3fa78cf019c2238b76f413b22dbacd7.js.map