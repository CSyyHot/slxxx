System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, LevelBase, _class, _crd, ccclass, property, inspector, Level1;

  function _reportPossibleCrUseOfLevelBase(extras) {
    _reporterNs.report("LevelBase", "../ui/LevelBase", _context.meta, extras);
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
      LevelBase = _unresolved_2.default;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "07ec54LT4hMzqMByG/nPLte", "Level1", undefined);

      __checkObsolete__(['_decorator']);

      ({
        ccclass,
        property,
        inspector
      } = _decorator);

      _export("default", Level1 = ccclass(_class = class Level1 extends (_crd && LevelBase === void 0 ? (_reportPossibleCrUseOfLevelBase({
        error: Error()
      }), LevelBase) : LevelBase) {}) || _class);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=bf34d778cbd1ba985412562816613a19bd56f1fe.js.map