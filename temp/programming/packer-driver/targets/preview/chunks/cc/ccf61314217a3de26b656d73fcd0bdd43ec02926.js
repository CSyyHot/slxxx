System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Camera, Layers, Node, ResolutionPolicy, SafeArea, Widget, screen, view, warn, oops, DelegateComponent, LayerDialog, LayerType, LayerTypeCls, LayerNotify, LayerPopUp, LayerUI, LayerManager, _crd, uiidMin, uiidMax, uiid;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  // 当前自动递增界面编号

  /** 自动获取界面唯一编号 */
  function getUiid() {
    if (uiid == uiidMax) uiid = uiidMin;
    uiid++;
    return uiid;
  }
  /** 界面层级管理器 */


  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUICallbacks(extras) {
    _reporterNs.report("UICallbacks", "./Defines", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDelegateComponent(extras) {
    _reporterNs.report("DelegateComponent", "./DelegateComponent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerDialog(extras) {
    _reporterNs.report("LayerDialog", "./LayerDialog", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerType(extras) {
    _reporterNs.report("LayerType", "./LayerEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerTypeCls(extras) {
    _reporterNs.report("LayerTypeCls", "./LayerEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerNotify(extras) {
    _reporterNs.report("LayerNotify", "./LayerNotify", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerPopUp(extras) {
    _reporterNs.report("LayerPopUp", "./LayerPopup", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerUI(extras) {
    _reporterNs.report("LayerUI", "./LayerUI", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIConfig(extras) {
    _reporterNs.report("UIConfig", "./UIConfig", _context.meta, extras);
  }

  _export("LayerManager", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Camera = _cc.Camera;
      Layers = _cc.Layers;
      Node = _cc.Node;
      ResolutionPolicy = _cc.ResolutionPolicy;
      SafeArea = _cc.SafeArea;
      Widget = _cc.Widget;
      screen = _cc.screen;
      view = _cc.view;
      warn = _cc.warn;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      DelegateComponent = _unresolved_3.DelegateComponent;
    }, function (_unresolved_4) {
      LayerDialog = _unresolved_4.LayerDialog;
    }, function (_unresolved_5) {
      LayerType = _unresolved_5.LayerType;
      LayerTypeCls = _unresolved_5.LayerTypeCls;
    }, function (_unresolved_6) {
      LayerNotify = _unresolved_6.LayerNotify;
    }, function (_unresolved_7) {
      LayerPopUp = _unresolved_7.LayerPopUp;
    }, function (_unresolved_8) {
      LayerUI = _unresolved_8.LayerUI;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7ba675xFGdHqIOykTysNzEu", "LayerManager", undefined);

      __checkObsolete__(['Camera', 'Layers', 'Node', 'ResolutionPolicy', 'SafeArea', 'Widget', 'screen', 'view', 'warn']);

      /** 自动生成界面编号最小值 */
      uiidMin = 1000000;
      /** 自动生成界面编号最大值 */

      uiidMax = 9999999;
      uiid = uiidMin;

      _export("LayerManager", LayerManager = class LayerManager {
        constructor() {
          /** 界面根节点 */
          this.root = void 0;

          /** 界面摄像机 */
          this.camera = void 0;

          /** 游戏界面特效层 */
          this.game = void 0;

          /** 新手引导层 */
          this.guide = void 0;

          /** 窗口宽高比例 */
          this.windowAspectRatio = 0;

          /** 设计宽高比例 */
          this.designAspectRatio = 0;

          /** 是否开启移动设备安全区域适配 */
          this.mobileSafeArea = false;

          /** 消息提示控制器，请使用show方法来显示 */
          this.notify = void 0;

          /** UI配置 */
          this.configs = {};

          /** 界面层集合 - 无自定义类型 */
          this.uiLayers = new Map();

          /** 界面层组件集合 */
          this.clsLayers = new Map();
          this.clsLayers.set((_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
            error: Error()
          }), LayerTypeCls) : LayerTypeCls).UI, _crd && LayerUI === void 0 ? (_reportPossibleCrUseOfLayerUI({
            error: Error()
          }), LayerUI) : LayerUI);
          this.clsLayers.set((_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
            error: Error()
          }), LayerTypeCls) : LayerTypeCls).PopUp, _crd && LayerPopUp === void 0 ? (_reportPossibleCrUseOfLayerPopUp({
            error: Error()
          }), LayerPopUp) : LayerPopUp);
          this.clsLayers.set((_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
            error: Error()
          }), LayerTypeCls) : LayerTypeCls).Dialog, _crd && LayerDialog === void 0 ? (_reportPossibleCrUseOfLayerDialog({
            error: Error()
          }), LayerDialog) : LayerDialog);
          this.clsLayers.set((_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
            error: Error()
          }), LayerTypeCls) : LayerTypeCls).Notify, _crd && LayerNotify === void 0 ? (_reportPossibleCrUseOfLayerNotify({
            error: Error()
          }), LayerNotify) : LayerNotify);
          this.clsLayers.set((_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
            error: Error()
          }), LayerTypeCls) : LayerTypeCls).Node, null);
        }
        /**
         * 注册自定义界面层对象
         * @param type  自定义界面层类型
         * @param cls   自定义界面层对象
         */


        registerLayerCls(type, cls) {
          if (this.clsLayers.has(type)) {
            console.error("已存在自定义界面层类型", type);
            return;
          }

          this.clsLayers.set(type, cls);
        }
        /**
         * 初始化界面层
         * @param root  界面根节点
         */


        initLayer(root, config) {
          if (config == null) {
            console.error("请升级到最新版本框架,界面层级管理修改为数据驱动。参考模板项目中的config.json配置文件");
            return;
          }

          this.root = root;
          this.initScreenAdapter();
          this.camera = this.root.getComponentInChildren(Camera); // 创建界面层

          for (var i = 0; i < config.length; i++) {
            var data = config[i];
            var layer = null;

            if (data.type == (_crd && LayerTypeCls === void 0 ? (_reportPossibleCrUseOfLayerTypeCls({
              error: Error()
            }), LayerTypeCls) : LayerTypeCls).Node) {
              layer = this.create_node(data.name);

              switch (data.name) {
                case (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
                  error: Error()
                }), LayerType) : LayerType).Game:
                  this.game = layer;
                  break;

                case (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
                  error: Error()
                }), LayerType) : LayerType).Guide:
                  this.guide = layer;
                  break;
              }
            } else {
              var cls = this.clsLayers.get(data.type);

              if (cls) {
                layer = new cls(data.name);
              } else {
                console.error("未识别的界面层类型", data.type);
              }
            }

            root.addChild(layer);
            if (layer instanceof (_crd && LayerUI === void 0 ? (_reportPossibleCrUseOfLayerUI({
              error: Error()
            }), LayerUI) : LayerUI)) this.uiLayers.set(data.name, layer);else if (layer instanceof (_crd && LayerNotify === void 0 ? (_reportPossibleCrUseOfLayerNotify({
              error: Error()
            }), LayerNotify) : LayerNotify)) this.notify = layer;
          }
        }
        /** 初始化屏幕适配 */


        initScreenAdapter() {
          var drs = view.getDesignResolutionSize();
          var ws = screen.windowSize;
          this.windowAspectRatio = ws.width / ws.height;
          this.designAspectRatio = drs.width / drs.height;
          var finalW = 0;
          var finalH = 0;

          if (this.windowAspectRatio > this.designAspectRatio) {
            finalH = drs.height;
            finalW = finalH * ws.width / ws.height;
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).log.logView("适配屏幕高度", "【横屏】");
          } else {
            finalW = drs.width;
            finalH = finalW * ws.height / ws.width;
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).log.logView("适配屏幕宽度", "【竖屏】");
          }

          view.setDesignResolutionSize(finalW, finalH, ResolutionPolicy.UNKNOWN);

          if (this.mobileSafeArea) {
            this.root.addComponent(SafeArea);
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).log.logView("开启移动设备安全区域适配");
          }
        }
        /**
         * 初始化所有UI的配置对象
         * @param configs 配置对象
         */


        init(configs) {
          this.configs = configs;
        }
        /**
         * 设置窗口打开失败回调
         * @param callback  回调方法
         */


        setOpenFailure(callback) {
          this.uiLayers.forEach(layer => {
            layer.onOpenFailure = callback;
          });
        }
        /**
         * 渐隐飘过提示
         * @param content 文本表示
         * @param useI18n 是否使用多语言
         * @example 
         * oops.gui.toast("提示内容");
         */


        toast(content, useI18n) {
          if (useI18n === void 0) {
            useI18n = false;
          }

          this.notify.toast(content, useI18n);
        }
        /** 打开等待提示 */


        waitOpen() {
          this.notify.waitOpen();
        }
        /** 关闭等待提示 */


        waitClose() {
          this.notify.waitClose();
        }
        /**
         * 设置界面配置
         * @param uiid   要设置的界面id
         * @param config 要设置的配置
         */


        setConfig(uiid, config) {
          if (config) this.configs[uiid] = config;else delete this.configs[uiid];
        }
        /**
         * 同步打开一个窗口
         * @param uiid          窗口唯一编号
         * @param uiArgs        窗口参数
         * @param callbacks     回调对象
         * @example
        var uic: UICallbacks = {
            onAdded: (node: Node, params: any) => {
                var comp = node.getComponent(LoadingViewComp) as ecs.Comp;
            }
            onRemoved:(node: Node | null, params: any) => {
                        
            }
        };
        oops.gui.open(UIID.Loading, null, uic);
         */


        open(uiid, uiArgs, callbacks) {
          if (uiArgs === void 0) {
            uiArgs = null;
          }

          var config = this.configs[uiid];

          if (config == null) {
            warn("\u6253\u5F00\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u914D\u7F6E\u4FE1\u606F\u4E0D\u5B58\u5728");
            return;
          }

          var layer = this.uiLayers.get(config.layer);

          if (layer) {
            layer.add(uiid, config, uiArgs, callbacks);
          } else {
            console.error("\u6253\u5F00\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u754C\u9762\u5C42\u4E0D\u5B58\u5728");
          }
        }
        /**
         * 异步打开一个窗口
         * @param uiid          窗口唯一编号
         * @param uiArgs        窗口参数
         * @example 
         * var node = await oops.gui.openAsync(UIID.Loading);
         */


        openAsync(uiid, uiArgs) {
          var _this = this;

          return _asyncToGenerator(function* () {
            if (uiArgs === void 0) {
              uiArgs = null;
            }

            return new Promise((resolve, reject) => {
              var callbacks = {
                onAdded: (node, params) => {
                  resolve(node);
                },
                onLoadFailure: () => {
                  resolve(null);
                }
              };

              _this.open(uiid, uiArgs, callbacks);
            });
          })();
        }
        /**
         * 通过界面配置打开一个界面
         * @param config 界面配置数据
         * @returns 
         */


        openAsyncConfig(config) {
          var _this2 = this;

          return new Promise( /*#__PURE__*/_asyncToGenerator(function* (resolve, reject) {
            var uiid = getUiid();
            config.auto = true;

            _this2.setConfig(uiid, config);

            yield (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).gui.openAsync(uiid, {
              uiid: uiid
            });
            resolve(uiid);
          }));
        }
        /**
         * 场景替换
         * @param removeUiId  移除场景编号
         * @param openUiId    新打开场景编号
         * @param uiArgs      新打开场景参数
         */


        replace(removeUiId, openUiId, uiArgs) {
          if (uiArgs === void 0) {
            uiArgs = null;
          }

          var callbacks = {
            onAdded: (node, params) => {
              this.remove(removeUiId);
            }
          };
          this.open(openUiId, uiArgs, callbacks);
        }
        /**
         * 异步场景替换
         * @param removeUiId  移除场景编号
         * @param openUiId    新打开场景编号
         * @param uiArgs      新打开场景参数
         */


        replaceAsync(removeUiId, openUiId, uiArgs) {
          var _this3 = this;

          if (uiArgs === void 0) {
            uiArgs = null;
          }

          return new Promise( /*#__PURE__*/_asyncToGenerator(function* (resolve, reject) {
            var node = yield _this3.openAsync(openUiId, uiArgs);

            if (node) {
              _this3.remove(removeUiId);

              resolve(node);
            } else {
              resolve(null);
            }
          }));
        }
        /**
         * 缓存中是否存在指定标识的窗口
         * @param uiid 窗口唯一标识
         * @example
         * oops.gui.has(UIID.Loading);
         */


        has(uiid) {
          var config = this.configs[uiid];

          if (config == null) {
            warn("\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u914D\u7F6E\u4E0D\u5B58\u5728\uFF0C\u914D\u7F6E\u4FE1\u606F\u4E0D\u5B58\u5728");
            return false;
          }

          var result = false;
          var layer = this.uiLayers.get(config.layer);

          if (layer) {
            result = layer.has(config.prefab);
          } else {
            console.error("\u9A8C\u8BC1\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u754C\u9762\u5C42\u4E0D\u5B58\u5728");
          }

          return result;
        }
        /**
         * 缓存中是否存在指定标识的窗口
         * @param uiid 窗口唯一标识
         * @example
         * oops.gui.has(UIID.Loading);
         */


        get(uiid) {
          var config = this.configs[uiid];

          if (config == null) {
            warn("\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u914D\u7F6E\u4E0D\u5B58\u5728\uFF0C\u914D\u7F6E\u4FE1\u606F\u4E0D\u5B58\u5728");
            return null;
          }

          var result = null;
          var layer = this.uiLayers.get(config.layer);

          if (layer) {
            result = layer.get(config.prefab);
          } else {
            console.error("\u83B7\u53D6\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u754C\u9762\u5C42\u4E0D\u5B58\u5728");
          }

          return result;
        }
        /**
         * 移除指定标识的窗口
         * @param uiid         窗口唯一标识
         * @param isDestroy    移除后是否释放（默认释放内存）
         * @example
         * oops.gui.remove(UIID.Loading);
         */


        remove(uiid, isDestroy) {
          if (isDestroy === void 0) {
            isDestroy = true;
          }

          var config = this.configs[uiid];

          if (config == null) {
            warn("\u5220\u9664\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u914D\u7F6E\u4FE1\u606F\u4E0D\u5B58\u5728");
            return;
          }

          var layer = this.uiLayers.get(config.layer);

          if (layer) {
            layer.remove(config.prefab, isDestroy);
          } else {
            console.error("\u79FB\u9664\u7F16\u53F7\u4E3A\u3010" + uiid + "\u3011\u7684\u754C\u9762\u5931\u8D25\uFF0C\u754C\u9762\u5C42\u4E0D\u5B58\u5728");
          }
        }
        /**
         * 通过界面节点移除
         * @param node          窗口节点
         * @param isDestroy     移除后是否释放资源（默认释放内存）
         * @example
         * oops.gui.removeByNode(cc.Node);
         */


        removeByNode(node, isDestroy) {
          if (isDestroy === void 0) {
            isDestroy = true;
          }

          if (node instanceof Node) {
            var comp = node.getComponent(_crd && DelegateComponent === void 0 ? (_reportPossibleCrUseOfDelegateComponent({
              error: Error()
            }), DelegateComponent) : DelegateComponent);

            if (comp && comp.vp) {
              // 释放显示的界面
              if (node.parent) {
                this.remove(comp.vp.uiid, isDestroy);
              } // 释放缓存中的界面
              else if (isDestroy) {
                var layer = this.uiLayers.get(comp.vp.config.layer);

                if (layer) {
                  // @ts-ignore 注：不对外使用
                  layer.removeCache(comp.vp.config.prefab);
                }
              }
            } else {
              warn("\u5F53\u524D\u5220\u9664\u7684 Node \u4E0D\u662F\u901A\u8FC7\u754C\u9762\u7BA1\u7406\u5668\u6DFB\u52A0");
              node.destroy();
            }
          }
        }
        /**
         * 清除所有窗口
         * @param isDestroy 移除后是否释放
         * @example
         * oops.gui.clear();
         */


        clear(isDestroy) {
          if (isDestroy === void 0) {
            isDestroy = false;
          }

          this.uiLayers.forEach(layer => {
            layer.clear(isDestroy);
          });
        }

        create_node(name) {
          var node = new Node(name);
          node.layer = Layers.Enum.UI_2D;
          var w = node.addComponent(Widget);
          w.isAlignLeft = w.isAlignRight = w.isAlignTop = w.isAlignBottom = true;
          w.left = w.right = w.top = w.bottom = 0;
          w.alignMode = 2;
          w.enabled = true;
          return node;
        }

      });

      _export("LayerType", LayerType);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ccf61314217a3de26b656d73fcd0bdd43ec02926.js.map