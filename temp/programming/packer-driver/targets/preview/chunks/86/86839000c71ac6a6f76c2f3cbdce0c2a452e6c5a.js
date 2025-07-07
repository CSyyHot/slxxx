System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Component, sp, _decorator, oops, GameResPath, _dec, _class, _crd, ccclass, property, RoleViewLoader;

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameResPath(extras) {
    _reporterNs.report("GameResPath", "../../common/config/GameResPath", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRole(extras) {
    _reporterNs.report("Role", "../Role", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Component = _cc.Component;
      sp = _cc.sp;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      GameResPath = _unresolved_3.GameResPath;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f8b09G7r6VIcbm3bJOdQS16", "RoleViewLoader", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 17:42:59
       * @LastEditors: dgflash
       * @LastEditTime: 2022-08-11 15:04:39
       */


      __checkObsolete__(['Component', 'sp', '_decorator']);

      ({
        ccclass,
        property
      } = _decorator);
      /** 角色资源加载 */

      _export("RoleViewLoader", RoleViewLoader = (_dec = ccclass('RoleViewLoader'), _dec(_class = class RoleViewLoader extends Component {
        constructor() {
          super(...arguments);
          this.spine = null;
        }

        onLoad() {
          this.node.on("load", this.onEmitLoad, this);
        }

        onEmitLoad(role) {
          this.spine = role.RoleView.spine;
          this.load(role.RoleModel.anim);
        }

        load(name) {
          this.node.active = false;
          var path = (_crd && GameResPath === void 0 ? (_reportPossibleCrUseOfGameResPath({
            error: Error()
          }), GameResPath) : GameResPath).getRolePath(name);
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).res.load(path, sp.SkeletonData, (err, sd) => {
            if (err) {
              console.error("\u52A8\u753B\u540D\u4E3A\u3010" + path + "\u3011\u7684\u89D2\u8272\u8D44\u6E90\u4E0D\u5B58\u5728");
              return;
            }

            this.spine.skeletonData = sd;
            this.spine.skeletonData.addRef();
            this.node.active = true;
            this.node.setPosition(0, -100);
          });
        }

        onDestroy() {
          if (this.spine.skeletonData) this.spine.skeletonData.decRef();
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=86839000c71ac6a6f76c2f3cbdce0c2a452e6c5a.js.map