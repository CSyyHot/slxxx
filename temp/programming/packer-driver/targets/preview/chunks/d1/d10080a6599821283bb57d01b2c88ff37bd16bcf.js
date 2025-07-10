System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, oops, resLoader, DelegateComponent, ViewUtil, ModuleUtil, _crd;

  function _reportPossibleCrUseOfoops(extras) {
    _reporterNs.report("oops", "../../core/Oops", _context.meta, extras);
  }

  function _reportPossibleCrUseOfresLoader(extras) {
    _reporterNs.report("resLoader", "../../core/common/loader/ResLoader", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUICallbacks(extras) {
    _reporterNs.report("UICallbacks", "../../core/gui/layer/Defines", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDelegateComponent(extras) {
    _reporterNs.report("DelegateComponent", "../../core/gui/layer/DelegateComponent", _context.meta, extras);
  }

  function _reportPossibleCrUseOfViewUtil(extras) {
    _reporterNs.report("ViewUtil", "../../core/utils/ViewUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCompType(extras) {
    _reporterNs.report("CompType", "../../libs/ecs/ECSModel", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCCComp(extras) {
    _reporterNs.report("CCComp", "./CCComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCCVMParentComp(extras) {
    _reporterNs.report("CCVMParentComp", "./CCVMParentComp", _context.meta, extras);
  }

  _export("ModuleUtil", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }, function (_unresolved_2) {
      oops = _unresolved_2.oops;
    }, function (_unresolved_3) {
      resLoader = _unresolved_3.resLoader;
    }, function (_unresolved_4) {
      DelegateComponent = _unresolved_4.DelegateComponent;
    }, function (_unresolved_5) {
      ViewUtil = _unresolved_5.ViewUtil;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "52a6cdAO5tGxaeE1TprZ5VK", "ModuleUtil", undefined);

      __checkObsolete__(['Node', '__private']);

      _export("ModuleUtil", ModuleUtil = class ModuleUtil {
        /**
         * 添加界面组件
         * @param ent      模块实体
         * @param ctor     界面逻辑组件
         * @param uiId     界面资源编号
         * @param uiArgs   界面参数
         */
        static addViewUi(ent, ctor, uiId, uiArgs) {
          if (uiArgs === void 0) {
            uiArgs = null;
          }

          var uic = {
            onAdded: (node, params) => {
              var comp = node.getComponent(ctor); //@ts-ignore

              if (!ent.has(ctor)) ent.add(comp);
            }
          };
          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.open(uiId, uiArgs, uic);
        }
        /**
         * 异步添加视图层组件
         * @param ent      模块实体
         * @param ctor     界面逻辑组件
         * @param uiId     界面资源编号
         * @param uiArgs   界面参数
         * @returns 界面节点
         */


        static addViewUiAsync(ent, ctor, uiId, uiArgs) {
          if (uiArgs === void 0) {
            uiArgs = null;
          }

          return new Promise((resolve, reject) => {
            var uic = {
              onAdded: (node, params) => {
                var comp = node.getComponent(ctor);
                ent.add(comp);
                resolve(node);
              },
              onLoadFailure: () => {
                resolve(null);
              }
            };
            (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
              error: Error()
            }), oops) : oops).gui.open(uiId, uiArgs, uic);
          });
        }
        /**
         * 通过资源内存中获取预制上的组件添加到ECS实体中
         * @param ent        模块实体
         * @param ctor       界面逻辑组件
         * @param parent     显示对象父级
         * @param url        显示资源地址
         * @param bundleName 资源包名称
         */


        static addView(ent, ctor, parent, url, bundleName) {
          if (bundleName === void 0) {
            bundleName = (_crd && resLoader === void 0 ? (_reportPossibleCrUseOfresLoader({
              error: Error()
            }), resLoader) : resLoader).defaultBundleName;
          }

          var node = (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
            error: Error()
          }), ViewUtil) : ViewUtil).createPrefabNode(url, bundleName);
          var comp = node.getComponent(ctor);
          ent.add(comp);
          node.parent = parent;
        }
        /**
         * 业务实体上移除界面组件
         * @param ent            模块实体
         * @param ctor           界面逻辑组件
         * @param uiId           界面资源编号
         * @param isDestroy      是否释放界面缓存（默认为释放界面缓存）
         * @param onRemoved      窗口关闭完成事件
         */


        static removeViewUi(ent, ctor, uiId, isDestroy, onRemoved) {
          if (isDestroy === void 0) {
            isDestroy = true;
          }

          var node = (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.get(uiId);

          if (!node) {
            if (onRemoved) onRemoved();
            return;
          }

          var comp = node.getComponent(_crd && DelegateComponent === void 0 ? (_reportPossibleCrUseOfDelegateComponent({
            error: Error()
          }), DelegateComponent) : DelegateComponent);

          if (comp) {
            if (comp.vp.callbacks.onBeforeRemove) {
              comp.onCloseWindowBefore = () => {
                ent.remove(ctor, isDestroy);
                if (onRemoved) onRemoved();
              };
            } else if (comp.vp.callbacks.onRemoved) {
              comp.onCloseWindow = () => {
                ent.remove(ctor, isDestroy);
                if (onRemoved) onRemoved();
              };
            } else {
              ent.remove(ctor, isDestroy);
              if (onRemoved) onRemoved();
            }
          } else {
            ent.remove(ctor, isDestroy);
            if (onRemoved) onRemoved();
          }

          (_crd && oops === void 0 ? (_reportPossibleCrUseOfoops({
            error: Error()
          }), oops) : oops).gui.remove(uiId, isDestroy);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=d10080a6599821283bb57d01b2c88ff37bd16bcf.js.map