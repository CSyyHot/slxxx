System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, native, sys, PlatformUtil, _crd;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  _export("PlatformUtil", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      native = _cc.native;
      sys = _cc.sys;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c08229jnmdPP5vR721N6GG9", "PlatformUtil", undefined);
      /*
       * @Date: 2021-08-14 16:17:03
       * @LastEditors: dgflash
       * @LastEditTime: 2022-09-02 14:39:03
       */


      /** 平台数据 */
      __checkObsolete__(['__private', 'native', 'sys']);

      _export("PlatformUtil", PlatformUtil = class PlatformUtil {
        /** 获取当前设备的网络类型, 如果网络类型无法获取，默认将返回 `sys.NetworkType.LAN` */
        static getNetworkType() {
          return sys.getNetworkType();
        }
        /**
         * 获取当前设备的电池电量，如果电量无法获取，默认将返回 1
         * @return - 0.0 ~ 1.0
         */


        static getBatteryLevel() {
          return sys.getBatteryLevel();
        }
        /** 尝试打开一个 web 页面，并非在所有平台都有效 */


        static openURL(url) {
          sys.openURL(url);
        }
        /** 拷贝字符串到剪切板 */


        static copyText(text) {
          return _asyncToGenerator(function* () {
            if (sys.isNative) {
              native.copyTextToClipboard(text);
            } else {
              yield navigator.clipboard.writeText(text);
            }
          })();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=1469f6b66f32d2c6bd2f2f7aa2d2ead8a64c0f97.js.map