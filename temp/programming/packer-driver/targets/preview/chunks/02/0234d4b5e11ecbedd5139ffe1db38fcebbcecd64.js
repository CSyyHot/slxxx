System.register(["__unresolved_0", "cc", "cc/env", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, BlockInputEvents, Layers, Node, Widget, instantiate, EDITOR, ViewUtil, PromptResType, Notify, LayerNotify, _crd;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _reportPossibleCrUseOfViewUtil(extras) {
    _reporterNs.report("ViewUtil", "../../utils/ViewUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfPromptResType(extras) {
    _reporterNs.report("PromptResType", "../GuiEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfNotify(extras) {
    _reporterNs.report("Notify", "../prompt/Notify", _context.meta, extras);
  }

  _export("LayerNotify", void 0);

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
      Widget = _cc.Widget;
      instantiate = _cc.instantiate;
    }, function (_ccEnv) {
      EDITOR = _ccEnv.EDITOR;
    }, function (_unresolved_2) {
      ViewUtil = _unresolved_2.ViewUtil;
    }, function (_unresolved_3) {
      PromptResType = _unresolved_3.PromptResType;
    }, function (_unresolved_4) {
      Notify = _unresolved_4.Notify;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "da14ax+B2xNsL2taQFOh7we", "LayerNotify", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-08-15 10:06:47
       * @LastEditors: dgflash
       * @LastEditTime: 2022-09-02 13:44:12
       */


      __checkObsolete__(['BlockInputEvents', 'Layers', 'Node', 'Widget', 'instantiate']);

      /*
       * 滚动消息提示层
       */
      _export("LayerNotify", LayerNotify = class LayerNotify extends Node {
        constructor(name) {
          super(name);
          this.black = void 0;

          /** 等待提示资源 */
          this.wait = null;

          /** 自定义弹出提示资源 */
          this.notify = null;

          /** 自定义弹出提示内容资源 */
          this.notifyItem = null;
          var widget = this.addComponent(Widget);
          widget.isAlignLeft = widget.isAlignRight = widget.isAlignTop = widget.isAlignBottom = true;
          widget.left = widget.right = widget.top = widget.bottom = 0;
          widget.alignMode = 2;
          widget.enabled = true;
          this.layer = Layers.Enum.UI_2D;
          this.black = this.addComponent(BlockInputEvents);
          this.black.enabled = false;
        }
        /** 打开等待提示 */


        waitOpen() {
          var _this = this;

          return _asyncToGenerator(function* () {
            if (_this.wait == null) {
              // 兼容编辑器预览模式
              if (EDITOR) {
                _this.wait = yield (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
                  error: Error()
                }), ViewUtil) : ViewUtil).createPrefabNodeAsync((_crd && PromptResType === void 0 ? (_reportPossibleCrUseOfPromptResType({
                  error: Error()
                }), PromptResType) : PromptResType).Wait);
              } else {
                _this.wait = (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
                  error: Error()
                }), ViewUtil) : ViewUtil).createPrefabNode((_crd && PromptResType === void 0 ? (_reportPossibleCrUseOfPromptResType({
                  error: Error()
                }), PromptResType) : PromptResType).Wait);
              }
            }

            if (_this.wait.parent == null) {
              _this.wait.parent = _this;
              _this.black.enabled = true;
            }
          })();
        }
        /** 关闭等待提示 */


        waitClose() {
          if (this.wait && this.wait.parent) {
            this.wait.parent = null;
            this.black.enabled = false;
          }
        }
        /**
         * 渐隐飘过提示
         * @param content 文本表示
         * @param useI18n 是否使用多语言
         */


        toast(content, useI18n) {
          var _this2 = this;

          return _asyncToGenerator(function* () {
            if (_this2.notify == null) {
              // 兼容编辑器预览模式
              if (EDITOR) {
                _this2.notify = yield (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
                  error: Error()
                }), ViewUtil) : ViewUtil).createPrefabNodeAsync((_crd && PromptResType === void 0 ? (_reportPossibleCrUseOfPromptResType({
                  error: Error()
                }), PromptResType) : PromptResType).Toast);
              } else {
                _this2.notify = (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
                  error: Error()
                }), ViewUtil) : ViewUtil).createPrefabNode((_crd && PromptResType === void 0 ? (_reportPossibleCrUseOfPromptResType({
                  error: Error()
                }), PromptResType) : PromptResType).Toast);
              }

              _this2.notifyItem = _this2.notify.children[0];
              _this2.notifyItem.parent = null;
            }

            _this2.notify.parent = _this2;
            var childNode = instantiate(_this2.notifyItem);
            var prompt = childNode.getChildByName("prompt");
            var toastCom = prompt.getComponent(_crd && Notify === void 0 ? (_reportPossibleCrUseOfNotify({
              error: Error()
            }), Notify) : Notify);
            childNode.parent = _this2.notify;

            toastCom.onComplete = () => {
              if (_this2.notify.children.length == 0) {
                _this2.notify.parent = null;
              }
            };

            toastCom.toast(content, useI18n); // 超过3个提示，就施放第一个提示

            if (_this2.notify.children.length > 3) {
              _this2.notify.children[0].destroy();
            }
          })();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=0234d4b5e11ecbedd5139ffe1db38fcebbcecd64.js.map