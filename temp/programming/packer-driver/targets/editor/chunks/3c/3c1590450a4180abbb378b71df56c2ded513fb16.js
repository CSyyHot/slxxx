System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, RoleAttributeType, RoleAnimatorType, WeaponName;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a8fd6FJ+ktLLIPAwIs4E7n3", "RoleEnum", undefined);

      /*
       * @Author: dgflash
       * @Date: 2022-01-26 14:14:34
       * @LastEditors: dgflash
       * @LastEditTime: 2022-01-27 15:49:36
       */

      /** 角色属性类型 */
      _export("RoleAttributeType", RoleAttributeType = /*#__PURE__*/function (RoleAttributeType) {
        RoleAttributeType["power"] = "power";
        RoleAttributeType["physical"] = "physical";
        RoleAttributeType["agile"] = "agile";
        RoleAttributeType["hp"] = "hp";
        return RoleAttributeType;
      }({}));
      /** 角色动作名 */


      _export("RoleAnimatorType", RoleAnimatorType = /*#__PURE__*/function (RoleAnimatorType) {
        RoleAnimatorType["Idle"] = "Idle";
        RoleAnimatorType["Attack"] = "Attack";
        RoleAnimatorType["Hurt"] = "Hurt";
        RoleAnimatorType["Dead"] = "Dead";
        return RoleAnimatorType;
      }({}));
      /** 武器名 */


      _export("WeaponName", WeaponName = {
        0: "Fist",
        1: "Katana",
        2: "CrossGun",
        3: "LongGun",
        4: "Razor",
        5: "Arch",
        6: "Crossbow",
        7: "IronCannon",
        8: "FireGun",
        9: "Wakizashi",
        10: "Kunai",
        11: "Dagger",
        12: "Kusarigama",
        13: "DanceFan",
        14: "Flag",
        15: "MilitaryFan",
        16: "Shield"
      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=3c1590450a4180abbb378b71df56c2ded513fb16.js.map