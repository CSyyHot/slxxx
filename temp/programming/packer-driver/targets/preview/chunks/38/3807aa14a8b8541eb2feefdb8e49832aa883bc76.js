System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Node, _decorator, oops, LabelChange, UIID, smc, tips, RoleViewInfoComp, GameComponent, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, Demo;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../../../extensions/oops-plugin-framework/assets/core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLabelChange(extras) {
    _reporterNs.report("LabelChange", "../../../../extensions/oops-plugin-framework/assets/libs/gui/label/LabelChange", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIID(extras) {
    _reporterNs.report("UIID", "../common/config/GameUIConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfsmc(extras) {
    _reporterNs.report("smc", "../common/ecs/SingletonModuleComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOftips(extras) {
    _reporterNs.report("tips", "../common/prompt/TipsManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewInfoComp(extras) {
    _reporterNs.report("RoleViewInfoComp", "../role/view/RoleViewInfoComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfGameComponent(extras) {
    _reporterNs.report("GameComponent", "db://oops-framework/module/common/GameComponent", _context.meta, extras);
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
      LabelChange = _unresolved_3.LabelChange;
    }, function (_unresolved_4) {
      UIID = _unresolved_4.UIID;
    }, function (_unresolved_5) {
      smc = _unresolved_5.smc;
    }, function (_unresolved_6) {
      tips = _unresolved_6.tips;
    }, function (_unresolved_7) {
      RoleViewInfoComp = _unresolved_7.RoleViewInfoComp;
    }, function (_unresolved_8) {
      GameComponent = _unresolved_8.GameComponent;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "46770277MVCUJmttx/Kqt/a", "Demo", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-07-03 16:13:17
       * @LastEditors: dgflash
       * @LastEditTime: 2023-08-28 17:23:59
       */


      __checkObsolete__(['Node', 'EventTouch', '_decorator']);

      ({
        ccclass,
        property
      } = _decorator); // 视图层实体是空的

      _export("Demo", Demo = (_dec = ccclass('Demo'), _dec2 = property(_crd && LabelChange === void 0 ? (_reportPossibleCrUseOfLabelChange({
        error: Error()
      }), LabelChange) : LabelChange), _dec(_class = (_class2 = class Demo extends (_crd && GameComponent === void 0 ? (_reportPossibleCrUseOfGameComponent({
        error: Error()
      }), GameComponent) : GameComponent) {
        constructor() {
          super(...arguments);
          this.lang = true;

          _initializerDefineProperty(this, "labChange", _descriptor, this);
        }

        start() {
          // resLoader.dump();
          // console.log("当前图集数量", dynamicAtlasManager.atlasCount);
          // console.log("可以创建的最大图集数量", dynamicAtlasManager.maxAtlasCount);
          // console.log("创建的图集的宽高", dynamicAtlasManager.textureSize);
          // console.log("可以添加进图集的图片的最大尺寸", dynamicAtlasManager.maxFrameSize);
          // console.log("可以添加进图集的图片的最大尺寸", dynamicAtlasManager.maxFrameSize);
          // console.log("是否是原生平台", sys.isNative);
          // console.log("是否是浏览器", sys.isBrowser);
          // console.log("是否是移动端平台", sys.isMobile);
          // console.log("是否是小端序", sys.isLittleEndian);
          // console.log("运行平台或环境", sys.platform);
          // console.log("运行环境的语言", sys.language);
          // console.log("运行环境的语言代码", sys.languageCode);
          // console.log("当前运行系统", sys.os);
          // console.log("运行系统版本字符串", sys.osVersion);
          // console.log("当前系统主版本", sys.osMainVersion);
          // console.log("当前运行的浏览器类型", sys.browserType);
          // console.log("获取当前设备的网络类型, 如果网络类型无法获取，默认将返回 `sys.NetworkType.LAN`", sys.getNetworkType());
          // console.log("取当前设备的电池电量，如果电量无法获取，默认将返回 1", sys.getBatteryLevel());
          this.labChange.changeTo(0.5, 250, () => {});
          this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        }

        onTouchEnd(event) {
          switch (event.target.name) {
            case "oops-tutorial":
              window.open("https://store.cocos.com/app/detail/6647", '_blank');
              break;

            case "oops-net":
              window.open("https://store.cocos.com/app/detail/5877", '_blank');
              break;

            case "oops-guide":
              window.open("https://store.cocos.com/app/detail/3653", '_blank');
              break;

            case "oops-moba":
              window.open("https://store.cocos.com/app/detail/3814", '_blank');
              break;

            case "oops-war-chess":
              window.open("https://store.cocos.com/app/detail/5676", '_blank');
              break;

            case "oops-turn-battle":
              window.open("https://store.cocos.com/app/detail/7062", '_blank');
              break;

            case "oops-tiledmap":
              window.open("https://store.cocos.com/app/detail/4428", '_blank');
              break;

            case "oops-rpg-player3d":
              window.open("https://store.cocos.com/app/detail/4139", '_blank');
              break;

            case "oops-rpg-player2d":
              window.open("https://store.cocos.com/app/detail/3675", '_blank');
              break;

            case "oops-hot-update":
              window.open("https://store.cocos.com/app/detail/7296", '_blank');
              break;
          }
        }

        btn_long(event, data) {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.toast(data, true);
        }
        /** 升级 */


        btn_level_up(event, data) {
          var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
            error: Error()
          }), smc) : smc).account.AccountModel.role;
          role.upgrade();
        }
        /** 攻击 */


        btn_attack(event, data) {
          var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
            error: Error()
          }), smc) : smc).account.AccountModel.role;
          role.attack();
        }
        /** 转职弓箭 */


        btn_change_job9(event, data) {
          var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
            error: Error()
          }), smc) : smc).account.AccountModel.role;
          role.changeJob(9);
        }
        /** 转职匕首 */


        btn_change_job5(event, data) {
          var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
            error: Error()
          }), smc) : smc).account.AccountModel.role;
          role.changeJob(5);
        }
        /** 转职刀 */


        btn_change_job1(event, data) {
          var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
            error: Error()
          }), smc) : smc).account.AccountModel.role;
          role.changeJob(1);
        }
        /** 打开角色界面 */


        btn_open_role_info(event, data) {
          return _asyncToGenerator(function* () {
            var role = (_crd && smc === void 0 ? (_reportPossibleCrUseOfsmc({
              error: Error()
            }), smc) : smc).account.AccountModel.role;
            var node = yield (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).gui.openAsync((_crd && UIID === void 0 ? (_reportPossibleCrUseOfUIID({
              error: Error()
            }), UIID) : UIID).Demo_Role_Info, "传递参数");
            if (node) role.add(node.getComponent(_crd && RoleViewInfoComp === void 0 ? (_reportPossibleCrUseOfRoleViewInfoComp({
              error: Error()
            }), RoleViewInfoComp) : RoleViewInfoComp));
          })();
        }
        /** 多语言切换 */


        btn_language(event, data) {
          console.log((_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).language.getLangByID("notify_show"));

          if (this.lang == false) {
            this.lang = true;
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).language.setLanguage("zh", () => {});
          } else {
            this.lang = false;
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).language.setLanguage("en", () => {});
          }
        }
        /** 弹出提示框 */


        btn_common_prompt(event, data) {
          (_crd && tips === void 0 ? (_reportPossibleCrUseOftips({
            error: Error()
          }), tips) : tips).test(() => {});
          (_crd && tips === void 0 ? (_reportPossibleCrUseOftips({
            error: Error()
          }), tips) : tips).test(() => {});
          (_crd && tips === void 0 ? (_reportPossibleCrUseOftips({
            error: Error()
          }), tips) : tips).confirm("内容1", () => {}, "确认1");
          (_crd && tips === void 0 ? (_reportPossibleCrUseOftips({
            error: Error()
          }), tips) : tips).confirm("内容2", () => {}, "确认2");
        }
        /** 漂浮提示框 */


        btn_notify_show(event, data) {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.toast("common_prompt_content", true);
        }
        /** 加载提示 */


        netInstableOpen(event, data) {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.waitOpen();
          setTimeout(() => {
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).gui.waitClose();
          }, 2000);
        }
        /** 背景音乐 */


        btn_audio_open1(event, data) {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.volumeMusic = 0.5;
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.playMusicLoop("audios/nocturne");
        }
        /** 背景音效 */


        btn_audio_open2(event, data) {
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).audio.playEffect("audios/Gravel");
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "labChange", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3807aa14a8b8541eb2feefdb8e49832aa883bc76.js.map