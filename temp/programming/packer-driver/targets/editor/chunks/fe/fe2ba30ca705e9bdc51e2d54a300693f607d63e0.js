System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Node, _decorator, oops, ecs, CCComp, UIID, SingletonModuleComp, _dec, _dec2, _class, _crd, ccclass, property, RoleViewInfoComp;

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCCComp(extras) {
    _reporterNs.report("CCComp", "../../../../../extensions/oops-plugin-framework/assets/module/common/CCComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIID(extras) {
    _reporterNs.report("UIID", "../../common/config/GameUIConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSingletonModuleComp(extras) {
    _reporterNs.report("SingletonModuleComp", "../../common/ecs/SingletonModuleComp", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Node = _cc.Node;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      ecs = _unresolved_3.ecs;
    }, function (_unresolved_4) {
      CCComp = _unresolved_4.CCComp;
    }, function (_unresolved_5) {
      UIID = _unresolved_5.UIID;
    }, function (_unresolved_6) {
      SingletonModuleComp = _unresolved_6.SingletonModuleComp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "0f2264R4d1JMpV/ODghFMkE", "RoleViewInfoComp", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-06-02 09:38:48
       * @LastEditors: dgflash
       * @LastEditTime: 2023-08-16 14:44:08
       */


      __checkObsolete__(['EventTouch', 'Node', '_decorator']);

      ({
        ccclass,
        property
      } = _decorator);
      /** 角色信息界面 */

      _export("RoleViewInfoComp", RoleViewInfoComp = (_dec = ccclass('RoleViewInfoComp'), _dec2 = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('RoleViewInfo', false), _dec(_class = _dec2(_class = class RoleViewInfoComp extends (_crd && CCComp === void 0 ? (_reportPossibleCrUseOfCCComp({
        error: Error()
      }), CCComp) : CCComp) {
        onAdded(args) {
          console.log(args);
          return true;
        }

        onLoad() {
          this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        }

        onTouchEnd(event) {
          switch (event.target.name) {
            case "btn_levelup":
              var role = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
                error: Error()
              }), ecs) : ecs).getSingleton(_crd && SingletonModuleComp === void 0 ? (_reportPossibleCrUseOfSingletonModuleComp({
                error: Error()
              }), SingletonModuleComp) : SingletonModuleComp).account.AccountModel.role;
              role.upgrade();
              break;

            case "btn_close":
              this.ent.remove(RoleViewInfoComp);
              break;
          }

          event.propagationStopped = true;
        }

        reset() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.remove((_crd && UIID === void 0 ? (_reportPossibleCrUseOfUIID({
            error: Error()
          }), UIID) : UIID).Demo_Role_Info, false); // 注：模拟二次删除清理缓存
          // setTimeout(() => {
          //     oops.gui.remove(UIID.Demo_Role_Info);
          // }, 1000);
        }

        onDestroy() {
          console.log("释放角色信息界面");
        }

      }) || _class) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=fe2ba30ca705e9bdc51e2d54a300693f607d63e0.js.map