System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, LanguageData, _crd, LanguageDataType, LanguageType;

  _export("LanguageData", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "27fb3sjD81JlIP2KFTSWUp4", "LanguageData", undefined);

      /*
       * @Author: dgflash
       * @Date: 2022-02-11 09:31:52
       * @LastEditors: dgflash
       * @LastEditTime: 2023-08-22 16:37:40
       */

      /** 框架支持的语言数据类型 */
      __checkObsolete__(['TTFFont']);

      _export("LanguageDataType", LanguageDataType = /*#__PURE__*/function (LanguageDataType) {
        LanguageDataType["Json"] = "Json";
        LanguageDataType["Excel"] = "Excel";
        return LanguageDataType;
      }({}));

      _export("LanguageData", LanguageData = class LanguageData {
        /** 
         * 通过多语言关键字获取语言文本 
         * 
         * 注：
         * 
         * 1、先获取language/json中的配置数据，如果没有者获取config/game/Language配置表中的多语言数据
         * 
         * 2、config/game/Language配置表可选使用，不用时不创建同名配置表即可
         * 
         * 3、config/game/Language配置表使用oops-plugin-excel-to-json插件生成，点击项目根目录下载update-oops-plugin-framework.bat或update-oops-plugin-framework.sh脚本下载插件
         */
        static getLangByID(labId) {
          let content = null;

          for (const [key, value] of this.language) {
            if (key == LanguageDataType.Excel) {
              let lang = value[labId];
              if (lang) content = lang[this.current];
            } else {
              content = value[labId];
            }

            if (content) return content;
          }

          return labId;
        }

      });

      /** JSON资源目录 */
      LanguageData.path_json = "language/json";

      /** 纹理资源目录 */
      LanguageData.path_texture = "language/texture";

      /** SPINE资源目录 */
      LanguageData.path_spine = "language/spine";

      /** 当前语言 */
      LanguageData.current = "";

      /** 语言数据 */
      LanguageData.language = new Map();

      /** TTF字体 */
      LanguageData.font = null;

      _export("LanguageType", LanguageType = ['LanguageLabel', 'LanguageSprite', 'LanguageSpine']);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=46305a2fa54ac93195e01b86c70c0c85860a6bea.js.map