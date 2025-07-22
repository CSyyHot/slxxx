System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, RoleAttributeType, RoleNumeric, RoleNumericDecorator, RoleNumericMap, RoleNumericPhysical, _crd;

  function _reportPossibleCrUseOfRoleAttributeType(extras) {
    _reporterNs.report("RoleAttributeType", "../RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleNumeric(extras) {
    _reporterNs.report("RoleNumeric", "./RoleNumeric", _context.meta, extras);
  }

  _export({
    RoleNumericDecorator: void 0,
    RoleNumericMap: void 0,
    RoleNumericPhysical: void 0
  });

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      RoleAttributeType = _unresolved_2.RoleAttributeType;
    }, function (_unresolved_3) {
      RoleNumeric = _unresolved_3.RoleNumeric;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "e317eRM1yRMLbPql0r+/Pvt", "RoleNumericMap", undefined);
      /*
       * @Author: dgflash
       * @Date: 2022-01-21 09:33:44
       * @LastEditors: dgflash
       * @LastEditTime: 2022-02-09 12:16:28
       */


      /** 角色数值装饰器 */
      _export("RoleNumericDecorator", RoleNumericDecorator = class RoleNumericDecorator {
        constructor() {
          /** 属性类型 */
          this.attribute = null;

          /** 属性数值 */
          this.value = 0;
        }

      });
      /** 所有模块角色属性集合 */


      _export("RoleNumericMap", RoleNumericMap = class RoleNumericMap {
        constructor(vm) {
          /** 角色属性 */
          this.attributes = new Map();

          /** 角色属性修饰器 */
          this.decorators = new Map();

          /** ＶＭ组件数据 */
          this.vm = null;
          this.vm = vm;
        }
        /** 添加属性修饰器 */


        addDecorator(rnd) {
          this.decorators.set(rnd, rnd.value);
          var rn = this.get(rnd.attribute);
          rn.decorator += rnd.value;
        }
        /** 移除属性修饰器 */


        removeDecorator(rnd) {
          this.decorators.delete(rnd);
          var rn = this.get(rnd.attribute);
          rn.decorator -= rnd.value;
        }
        /** 获取角色属性 */


        get(type) {
          var attr = this.attributes.get(type);

          if (attr == null) {
            switch (type) {
              case (_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
                error: Error()
              }), RoleAttributeType) : RoleAttributeType).physical:
                attr = new RoleNumericPhysical(type, this);
                break;

              default:
                attr = new (_crd && RoleNumeric === void 0 ? (_reportPossibleCrUseOfRoleNumeric({
                  error: Error()
                }), RoleNumeric) : RoleNumeric)(type, this);
                break;
            }

            this.attributes.set(type, attr);

            attr.onUpdate = rn => {
              this.vm[rn.type] = rn.value;
            };
          }

          return attr;
        }

        forEach(callbackfn, thisArg) {
          this.attributes.forEach(callbackfn, thisArg);
        }
        /** 重置属性值为零 */


        reset() {
          this.decorators.clear();
          this.attributes.forEach((value, key, map) => {
            value.reset();
          });
        }

      });
      /** 体质属性 */


      _export("RoleNumericPhysical", RoleNumericPhysical = class RoleNumericPhysical extends (_crd && RoleNumeric === void 0 ? (_reportPossibleCrUseOfRoleNumeric({
        error: Error()
      }), RoleNumeric) : RoleNumeric) {
        update() {
          super.update(); // 每点体质 = 0.5 生命

          this.attributes.get((_crd && RoleAttributeType === void 0 ? (_reportPossibleCrUseOfRoleAttributeType({
            error: Error()
          }), RoleAttributeType) : RoleAttributeType).hp).base = Math.floor(this.value * 0.5);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=654c6d845d41bbe0a7bf57c248e283825aa61f31.js.map