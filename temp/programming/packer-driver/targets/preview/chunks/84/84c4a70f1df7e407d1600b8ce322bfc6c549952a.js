System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, _dec, _class, _class2, _crd, ccclass, property, SingletonMgr;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "68f3c4sRxlPCY0dcxodOC5c", "SingletonMgr", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node']);

      ({
        ccclass,
        property
      } = _decorator); //单例模式基类

      _export("SingletonMgr", SingletonMgr = (_dec = ccclass('SingletonMgr'), _dec(_class = (_class2 = class SingletonMgr {
        constructor() {
          var actualClass = new.target;

          if (SingletonMgr.instaces.has(actualClass)) {
            throw new Error("An instance of " + actualClass.name + " already exists");
          }

          SingletonMgr.instaces.set(actualClass, this);
        }

        static getInstance() {
          if (!SingletonMgr.instaces.has(this)) {
            SingletonMgr.instaces.set(this, Reflect.construct(this, []));
          }

          return SingletonMgr.instaces.get(this);
        }

        static destroyInstance() {
          SingletonMgr.instaces.delete(this);
        }

        static hasInstance() {
          return SingletonMgr.instaces.has(this);
        }

      }, _class2.instaces = new WeakMap(), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=84c4a70f1df7e407d1600b8ce322bfc6c549952a.js.map