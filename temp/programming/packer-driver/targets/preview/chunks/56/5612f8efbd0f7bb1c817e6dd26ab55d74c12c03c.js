System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, BlockInputEvents, Layers, Node, ViewUtil, PromptResType, LayerUI, LayerPopUp, _crd;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _reportPossibleCrUseOfViewUtil(extras) {
    _reporterNs.report("ViewUtil", "../../utils/ViewUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPromptResType(extras) {
    _reporterNs.report("PromptResType", "../GuiEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfViewParams(extras) {
    _reporterNs.report("ViewParams", "./Defines", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLayerUI(extras) {
    _reporterNs.report("LayerUI", "./LayerUI", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIConfig(extras) {
    _reporterNs.report("UIConfig", "./UIConfig", _context.meta, extras);
  }

  _export("LayerPopUp", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      BlockInputEvents = _cc.BlockInputEvents;
      Layers = _cc.Layers;
      Node = _cc.Node;
    }, function (_unresolved_2) {
      ViewUtil = _unresolved_2.ViewUtil;
    }, function (_unresolved_3) {
      PromptResType = _unresolved_3.PromptResType;
    }, function (_unresolved_4) {
      LayerUI = _unresolved_4.LayerUI;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "25d07BQBCFADaSsh/I3GrTX", "LayerPopup", undefined);
      /*
       * @Date: 2021-11-24 16:08:36
       * @LastEditors: dgflash
       * @LastEditTime: 2022-09-02 13:44:28
       */


      __checkObsolete__(['BlockInputEvents', 'EventTouch', 'Layers', 'Node']);

      /* 弹窗层，允许同时弹出多个窗口 */
      _export("LayerPopUp", LayerPopUp = class LayerPopUp extends (_crd && LayerUI === void 0 ? (_reportPossibleCrUseOfLayerUI({
        error: Error()
      }), LayerUI) : LayerUI) {
        constructor(name) {
          super(name);

          /** 触摸事件阻挡 */
          this.black = void 0;

          /** 半透明遮罩资源 */
          this.mask = void 0;
          this.layer = Layers.Enum.UI_2D;
          this.on(Node.EventType.CHILD_ADDED, this.onChildAdded, this);
          this.on(Node.EventType.CHILD_REMOVED, this.onChildRemoved, this);
        }

        onChildAdded(child) {
          if (this.mask) {
            this.mask.setSiblingIndex(this.children.length - 2);
          }
        }

        onChildRemoved(child) {
          if (this.mask) {
            this.mask.setSiblingIndex(this.children.length - 2);
          }
        }

        showUi(vp) {
          var _superprop_getShowUi = () => super.showUi,
              _this = this;

          return _asyncToGenerator(function* () {
            var r = yield _superprop_getShowUi().call(_this, vp);

            if (r) {
              // 界面加载完成显示时，启动触摸非窗口区域关闭
              _this.openVacancyRemove(vp.config); // 界面加载完成显示时，层级事件阻挡


              _this.black.enabled = true;
            }

            return r;
          })();
        }

        onCloseWindow(vp) {
          super.onCloseWindow(vp); // 界面关闭后，关闭触摸事件阻挡、关闭触摸非窗口区域关闭、关闭遮罩

          this.setBlackDisable();
        }
        /** 设置触摸事件阻挡 */


        setBlackDisable() {
          // 所有弹窗关闭后，关闭事件阻挡功能
          if (this.ui_nodes.size == 0) {
            if (this.black) this.black.enabled = false;
            this.closeVacancyRemove();
            this.closeMask();
          }
        }
        /** 关闭遮罩 */


        closeMask() {
          if (this.mask == null) return;
          var flag = true;

          for (var value of this.ui_nodes.values()) {
            if (value.config.mask) {
              flag = false;
              break;
            }
          }

          if (flag) {
            this.mask.parent = null;
          }
        }
        /** 启动触摸非窗口区域关闭 */


        openVacancyRemove(config) {
          // 背景半透明遮罩
          if (this.mask == null) {
            this.mask = (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
              error: Error()
            }), ViewUtil) : ViewUtil).createPrefabNode((_crd && PromptResType === void 0 ? (_reportPossibleCrUseOfPromptResType({
              error: Error()
            }), PromptResType) : PromptResType).Mask);
            this.mask.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
            this.black = this.mask.addComponent(BlockInputEvents);
            this.black.enabled = false;
          }

          if (config.mask) {
            this.mask.parent = this;
          }
        }
        /** 触摸非窗口区域关闭 */


        onTouchEnd(event) {
          if (this.ui_nodes.size > 0) {
            var vp = this.ui_nodes.array[this.ui_nodes.size - 1];

            if (vp.valid && vp.config.vacancy) {
              this.remove(vp.config.prefab, vp.config.destroy);
            }
          }
        }
        /** 关闭触摸非窗口区域关闭 */


        closeVacancyRemove() {
          var flag = true;

          for (var value of this.ui_nodes.values()) {
            if (value.config.vacancy) {
              flag = false;
              break;
            }
          }

          if (flag && this.hasEventListener(Node.EventType.TOUCH_END, this.onTouchEnd, this)) {
            this.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          }
        }

        clear(isDestroy) {
          super.clear(isDestroy);
          if (this.black) this.black.enabled = false;
          this.closeVacancyRemove();
          this.closeMask();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=5612f8efbd0f7bb1c817e6dd26ab55d74c12c03c.js.map