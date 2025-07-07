System.register(["__unresolved_0", "cc"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, RoleNumeric, _crd, RoleModuleType;

  function _reportPossibleCrUseOfRoleAttributeType(extras) {
    _reporterNs.report("RoleAttributeType", "../RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleNumericMap(extras) {
    _reporterNs.report("RoleNumericMap", "./RoleNumericMap", _context.meta, extras);
  }

  _export("RoleNumeric", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "5565079T3JNp7JldpSO7spj", "RoleNumeric", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-01-20 18:20:32
       * @LastEditors: dgflash
       * @LastEditTime: 2022-02-09 13:11:39
       */


      /** 影响角色属性的模块 */
      _export("RoleModuleType", RoleModuleType = /*#__PURE__*/function (RoleModuleType) {
        RoleModuleType[RoleModuleType["Base"] = 0] = "Base";
        RoleModuleType[RoleModuleType["Job"] = 1] = "Job";
        RoleModuleType[RoleModuleType["Level"] = 2] = "Level";
        RoleModuleType[RoleModuleType["Equip"] = 3] = "Equip";
        RoleModuleType[RoleModuleType["Decorator"] = 4] = "Decorator";
        RoleModuleType[RoleModuleType["Skill"] = 5] = "Skill";
        return RoleModuleType;
      }({}));
      /** 
       * 角色属性对象
       * 1、不同模块设置对应的属性值
       * 2、任意模块的属性值修改时，自动角色属性更新后的数值和
       */


      _export("RoleNumeric", RoleNumeric = class RoleNumeric {
        constructor(type, attributes) {
          /** 数值更新事件 */
          this.onUpdate = null;

          /** 属性类型 */
          this.type = null;

          /** 各模块附加值求和总数值 */
          this.value = 0;

          /** 属性值集合 */
          this.attributes = void 0;

          /** 分组不同模块数值 */
          this.values = new Map();
          this.type = type;
          this.attributes = attributes; // 设置初始值

          var rmt = RoleModuleType;

          for (var key in rmt) {
            var k = Number(key);
            if (k > -1) this.values.set(k, 0);
          }
        }
        /** 获取指定模块属性值 */


        getValue(module) {
          return this.values.get(module);
        }
        /** 设置指定模块属性值 */


        setValue(module, value) {
          this.values.set(module, value);
          this.update();
        }

        update() {
          var result = 0;
          this.values.forEach(value => {
            result += value;
          });
          this.value = result;
          this.onUpdate && this.onUpdate(this);
        }

        reset() {
          this.values.clear();
          this.update();
        }
        /** 角色基础属性 */


        get base() {
          return this.getValue(RoleModuleType.Base);
        }

        set base(value) {
          this.setValue(RoleModuleType.Base, value);
        }
        /** 等级属性 */


        get level() {
          return this.getValue(RoleModuleType.Level);
        }

        set level(value) {
          this.setValue(RoleModuleType.Level, value);
        }
        /** 角色职业属性 */


        get job() {
          return this.getValue(RoleModuleType.Job);
        }

        set job(value) {
          this.setValue(RoleModuleType.Job, value);
        }
        /** 角色装备属性 */


        get equip() {
          return this.getValue(RoleModuleType.Equip);
        }

        set equip(value) {
          this.setValue(RoleModuleType.Equip, value);
        }
        /** 修饰器属性 */


        get decorator() {
          return this.getValue(RoleModuleType.Decorator);
        }

        set decorator(value) {
          this.setValue(RoleModuleType.Decorator, value);
        }
        /** 技能附加属性 */


        get skill() {
          return this.getValue(RoleModuleType.Skill);
        }

        set skill(value) {
          this.setValue(RoleModuleType.Skill, value);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=399b900ddd35afafe864755772116768d2200fc5.js.map