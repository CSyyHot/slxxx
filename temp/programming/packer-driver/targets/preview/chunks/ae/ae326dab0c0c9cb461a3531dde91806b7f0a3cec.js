System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, SingletonMgr, _class, _class2, _crd, ccclass, property, inspector, Logic_Game;

  function _reportPossibleCrUseOfSingletonMgr(extras) {
    _reporterNs.report("SingletonMgr", "../../common/SingletonMgr", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
    }, function (_unresolved_2) {
      SingletonMgr = _unresolved_2.SingletonMgr;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "4b229ytsYNKJ785VvqkJ7CZ", "Logic_game", undefined);

      __checkObsolete__(['_decorator']);

      // import { SingletonMgr } from "../../framework/SingletonManager";
      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", Logic_Game = ccclass(_class = (_class2 = class Logic_Game extends (_crd && SingletonMgr === void 0 ? (_reportPossibleCrUseOfSingletonMgr({
        error: Error()
      }), SingletonMgr) : SingletonMgr) {
        constructor() {
          super();
          this.logic_key = "Logic_Game";
        } //获取当前执行到那一层了


        static getCurLayerIndex() {
          return this._layerIndex;
        }

        static setCurLayerIndex(index) {
          this._layerIndex = index;
        } //获取当前走到哪一关了


        static getCurLevel() {
          return this._level;
        }

        static setCurLevel(level) {
          this._level = level;
        }

      }, _class2._layerIndex = 0, _class2._level = 0, _class2)) || _class);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ae326dab0c0c9cb461a3531dde91806b7f0a3cec.js.map