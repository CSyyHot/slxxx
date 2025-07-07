System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, ScreenAdapterType, LayerType, LayerTypeCls;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a33b5ZFcqBFkIDJsP9KM/6c", "LayerEnum", undefined);

      /** 屏幕适配类型 */
      _export("ScreenAdapterType", ScreenAdapterType = /*#__PURE__*/function (ScreenAdapterType) {
        ScreenAdapterType[ScreenAdapterType["Auto"] = 0] = "Auto";
        ScreenAdapterType[ScreenAdapterType["Landscape"] = 1] = "Landscape";
        ScreenAdapterType[ScreenAdapterType["Portrait"] = 2] = "Portrait";
        return ScreenAdapterType;
      }({}));
      /** 界面层类型 */


      _export("LayerType", LayerType = /*#__PURE__*/function (LayerType) {
        LayerType["Game"] = "LayerGame";
        LayerType["UI"] = "LayerUI";
        LayerType["PopUp"] = "LayerPopUp";
        LayerType["Dialog"] = "LayerDialog";
        LayerType["System"] = "LayerSystem";
        LayerType["Notify"] = "LayerNotify";
        LayerType["Guide"] = "LayerGuide";
        return LayerType;
      }({}));
      /** 界面层组件类型 */


      _export("LayerTypeCls", LayerTypeCls = /*#__PURE__*/function (LayerTypeCls) {
        LayerTypeCls["UI"] = "UI";
        LayerTypeCls["PopUp"] = "PopUp";
        LayerTypeCls["Dialog"] = "Dialog";
        LayerTypeCls["Notify"] = "Notify";
        LayerTypeCls["Node"] = "Node";
        return LayerTypeCls;
      }({}));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=378b26748a8d22ce6b207ba0cc21542d3213d98f.js.map