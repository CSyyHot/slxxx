System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Component, Node, UITransform, v3, _decorator, oops, _dec, _class, _crd, ccclass, property, RoleViewController;

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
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
      Node = _cc.Node;
      UITransform = _cc.UITransform;
      v3 = _cc.v3;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "2a2ffJk1U9GaJF7CVOOUP2i", "RoleViewController", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 17:42:59
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 17:57:33
       */


      __checkObsolete__(['Component', 'EventTouch', 'Node', 'UITransform', 'v3', '_decorator']);

      ({
        ccclass,
        property
      } = _decorator);
      /** 角色资源加载 */

      _export("RoleViewController", RoleViewController = (_dec = ccclass('RoleViewController'), _dec(_class = class RoleViewController extends Component {
        constructor(...args) {
          super(...args);

          /** 角色对象 */
          this.role = null;
        }

        onLoad() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.game.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        }

        onTouchEnd(event) {
          // 注：角色移动控制代码在RPG类游戏中，应该设计到地图模块监听触摸事件。因为测试代码只有一个角色，为了简少DEMO代码量，只表达程序设计思想
          var uit = this.node.parent.getComponent(UITransform);
          var x = event.getUILocation().x - uit.contentSize.width / 2;
          var y = event.getUILocation().y - uit.contentSize.height / 2;
          this.role.move(v3(x, y));
          if (x < this.role.RoleView.node.position.x) this.role.RoleView.animator.left();else this.role.RoleView.animator.right();
        }

        onDestroy() {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.game.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6e05d547db8d34715af98a3185a6a042901b8bdd.js.map