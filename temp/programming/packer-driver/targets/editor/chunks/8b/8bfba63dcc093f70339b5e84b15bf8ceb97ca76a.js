System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, LayerType, BundleName, _crd, UIID, UIConfigData;

  function _reportPossibleCrUseOfLayerType(extras) {
    _reporterNs.report("LayerType", "db://oops-framework/core/gui/layer/LayerEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUIConfig(extras) {
    _reporterNs.report("UIConfig", "db://oops-framework/core/gui/layer/UIConfig", _context.meta, extras);
  }

  function _reportPossibleCrUseOfBundleName(extras) {
    _reporterNs.report("BundleName", "../../../common/GameConfig", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      LayerType = _unresolved_2.LayerType;
    }, function (_unresolved_3) {
      BundleName = _unresolved_3.BundleName;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "ffa5c27PYVCvoC7Y7YOyl/8", "GameUIConfig", undefined);
      /*
       * @Date: 2021-08-12 09:33:37
       * @LastEditors: dgflash
       * @LastEditTime: 2022-11-11 17:41:53
       */


      /** 界面唯一标识（方便服务器通过编号数据触发界面打开） */
      _export("UIID", UIID = /*#__PURE__*/function (UIID) {
        UIID[UIID["Loading"] = 1] = "Loading";
        UIID[UIID["Alert"] = 2] = "Alert";
        UIID[UIID["Confirm"] = 3] = "Confirm";
        UIID[UIID["Demo"] = 4] = "Demo";
        UIID[UIID["Demo_Role_Info"] = 5] = "Demo_Role_Info";
        UIID[UIID["UI_Hall"] = 6] = "UI_Hall";
        UIID[UIID["UI_Game"] = 7] = "UI_Game";
        UIID[UIID["UI_Result"] = 8] = "UI_Result";
        UIID[UIID["UI_Setting"] = 9] = "UI_Setting";
        UIID[UIID["UI_Collect"] = 10] = "UI_Collect";
        return UIID;
      }({}));
      /** 打开界面方式的配置数据 */


      _export("UIConfigData", UIConfigData = {
        [UIID.Loading]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).UI,
          prefab: "loading/prefab/loading",
          bundle: "resources"
        },
        [UIID.Alert]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).Dialog,
          prefab: "common/prefab/alert",
          mask: true
        },
        [UIID.Confirm]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).Dialog,
          prefab: "common/prefab/confirm",
          mask: true
        },
        [UIID.Demo]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).UI,
          prefab: "gui/prefab/demo"
        },
        [UIID.Demo_Role_Info]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).UI,
          prefab: "gui/prefab/role_info"
        },
        [UIID.UI_Game]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).UI,
          prefab: "prefabs/UI_Game",
          mask: true,
          bundle: 'game'
        },
        [UIID.UI_Hall]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).UI,
          prefab: "prefabs/UI_Hall",
          mask: true,
          bundle: (_crd && BundleName === void 0 ? (_reportPossibleCrUseOfBundleName({
            error: Error()
          }), BundleName) : BundleName).Home
        },
        [UIID.UI_Result]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).PopUp,
          prefab: "prefabs/UI_Result",
          mask: true,
          bundle: 'game'
        },
        [UIID.UI_Setting]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).Dialog,
          prefab: "common/prefab/UI_Setting",
          mask: true,
          bundle: "resources"
        },
        [UIID.UI_Collect]: {
          layer: (_crd && LayerType === void 0 ? (_reportPossibleCrUseOfLayerType({
            error: Error()
          }), LayerType) : LayerType).PopUp,
          prefab: "prefabs/UI_Collect",
          mask: true,
          bundle: 'home'
        }
      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=8bfba63dcc093f70339b5e84b15bf8ceb97ca76a.js.map