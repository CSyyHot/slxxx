System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, sp, _decorator, ecs, CCComp, RoleEvent, RoleViewAnimator, RoleViewController, RoleViewLoader, _dec, _dec2, _dec3, _class, _class2, _descriptor, _crd, ccclass, property, RoleViewComp;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCCComp(extras) {
    _reporterNs.report("CCComp", "../../../../../extensions/oops-plugin-framework/assets/module/common/CCComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../Role", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleEvent(extras) {
    _reporterNs.report("RoleEvent", "../RoleEvent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewAnimator(extras) {
    _reporterNs.report("RoleViewAnimator", "./RoleViewAnimator", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewController(extras) {
    _reporterNs.report("RoleViewController", "./RoleViewController", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewLoader(extras) {
    _reporterNs.report("RoleViewLoader", "./RoleViewLoader", _context.meta, extras);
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
      ecs = _unresolved_2.ecs;
    }, function (_unresolved_3) {
      CCComp = _unresolved_3.CCComp;
    }, function (_unresolved_4) {
      RoleEvent = _unresolved_4.RoleEvent;
    }, function (_unresolved_5) {
      RoleViewAnimator = _unresolved_5.RoleViewAnimator;
    }, function (_unresolved_6) {
      RoleViewController = _unresolved_6.RoleViewController;
    }, function (_unresolved_7) {
      RoleViewLoader = _unresolved_7.RoleViewLoader;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "60726sarbtIDJfLLE+75yKL", "RoleViewComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 17:42:59
       * @LastEditors: dgflash
       * @LastEditTime: 2022-08-05 10:32:42
       */


      __checkObsolete__(['sp', '_decorator']);

      ({
        ccclass,
        property
      } = _decorator);
      /** 角色显示组件 */

      _export("RoleViewComp", RoleViewComp = (_dec = ccclass('RoleViewComp'), _dec2 = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleView', false), _dec3 = property({
        type: sp.Skeleton,
        tooltip: '角色动画'
      }), _dec(_class = _dec2(_class = (_class2 = class RoleViewComp extends (_crd && CCComp === void 0 ? (_reportPossibleCrUseOfCCComp({
        error: Error()
      }), CCComp) : CCComp) {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "spine", _descriptor, this);

          /** 角色动画资源管理 */
          this.loader = null;

          /** 角色动画规则管理 */
          this.animator = null;

          /** 角色控制器 */
          this.controller = null;
        }

        /** 视图层逻辑代码分离演示 */
        onLoad() {
          var role = this.ent;
          this.loader = this.node.addComponent(_crd && RoleViewLoader === void 0 ? (_reportPossibleCrUseOfRoleViewLoader({
            error: Error()
          }), RoleViewLoader) : RoleViewLoader);
          this.node.emit("load", role);
          this.animator = this.spine.getComponent(_crd && RoleViewAnimator === void 0 ? (_reportPossibleCrUseOfRoleViewAnimator({
            error: Error()
          }), RoleViewAnimator) : RoleViewAnimator);
          this.animator.role = role;
          this.controller = this.node.addComponent(_crd && RoleViewController === void 0 ? (_reportPossibleCrUseOfRoleViewController({
            error: Error()
          }), RoleViewController) : RoleViewController);
          this.controller.role = role;
          this.on((_crd && RoleEvent === void 0 ? (_reportPossibleCrUseOfRoleEvent({
            error: Error()
          }), RoleEvent) : RoleEvent).ChangeJob, this.onHandler, this);
        }
        /** 业务层全局消息通知视图层逻辑处理，两层之间逻辑解耦合演示 */


        onHandler(event, args) {
          switch (event) {
            case (_crd && RoleEvent === void 0 ? (_reportPossibleCrUseOfRoleEvent({
              error: Error()
            }), RoleEvent) : RoleEvent).ChangeJob:
              this.animator.refresh();
              break;
          }
        }

        reset() {
          this.node.destroy();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "spine", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ba06c71026f6aad3444ad22ae6e12bffd1f684f4.js.map