System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8", "__unresolved_9", "__unresolved_10", "__unresolved_11"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Vec3, ViewUtil, ecs, MoveToComp, RoleChangeJobComp, RoleUpgradeComp, RoleAnimatorType, RoleModelBaseComp, RoleModelComp, RoleModelJobComp, RoleModelLevelComp, RoleViewComp, _dec, _class, _crd, Role;

  function _reportPossibleCrUseOfViewUtil(extras) {
    _reporterNs.report("ViewUtil", "../../../../extensions/oops-plugin-framework/assets/core/utils/ViewUtil", _context.meta, extras);
  }

  function _reportPossibleCrUseOfecs(extras) {
    _reporterNs.report("ecs", "../../../../extensions/oops-plugin-framework/assets/libs/ecs/ECS", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMoveToComp(extras) {
    _reporterNs.report("MoveToComp", "../common/ecs/position/MoveTo", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleChangeJobComp(extras) {
    _reporterNs.report("RoleChangeJobComp", "./bll/RoleChangeJob", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleUpgradeComp(extras) {
    _reporterNs.report("RoleUpgradeComp", "./bll/RoleUpgrade", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleAnimatorType(extras) {
    _reporterNs.report("RoleAnimatorType", "./model/RoleEnum", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelBaseComp(extras) {
    _reporterNs.report("RoleModelBaseComp", "./model/RoleModelBaseComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelComp(extras) {
    _reporterNs.report("RoleModelComp", "./model/RoleModelComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelJobComp(extras) {
    _reporterNs.report("RoleModelJobComp", "./model/RoleModelJobComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleModelLevelComp(extras) {
    _reporterNs.report("RoleModelLevelComp", "./model/RoleModelLevelComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewComp(extras) {
    _reporterNs.report("RoleViewComp", "./view/RoleViewComp", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRoleViewInfoComp(extras) {
    _reporterNs.report("RoleViewInfoComp", "./view/RoleViewInfoComp", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Vec3 = _cc.Vec3;
    }, function (_unresolved_2) {
      ViewUtil = _unresolved_2.ViewUtil;
    }, function (_unresolved_3) {
      ecs = _unresolved_3.ecs;
    }, function (_unresolved_4) {
      MoveToComp = _unresolved_4.MoveToComp;
    }, function (_unresolved_5) {
      RoleChangeJobComp = _unresolved_5.RoleChangeJobComp;
    }, function (_unresolved_6) {
      RoleUpgradeComp = _unresolved_6.RoleUpgradeComp;
    }, function (_unresolved_7) {
      RoleAnimatorType = _unresolved_7.RoleAnimatorType;
    }, function (_unresolved_8) {
      RoleModelBaseComp = _unresolved_8.RoleModelBaseComp;
    }, function (_unresolved_9) {
      RoleModelComp = _unresolved_9.RoleModelComp;
    }, function (_unresolved_10) {
      RoleModelJobComp = _unresolved_10.RoleModelJobComp;
    }, function (_unresolved_11) {
      RoleModelLevelComp = _unresolved_11.RoleModelLevelComp;
    }, function (_unresolved_12) {
      RoleViewComp = _unresolved_12.RoleViewComp;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "deb5akLVylKA59zKO2WIC+K", "Role", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-11-18 17:47:56
       * @LastEditors: dgflash
       * @LastEditTime: 2022-08-01 13:49:32
       */


      __checkObsolete__(['Node', 'Vec3']);

      /** 
       * 角色实体 
       * 需求
       * 1、角色基础属性的数据结构（唯一标识、名字、等级、经验、角色属性等）
       * 2、角色基础属性信息（力量、敏捷、生命等）
       * 3、角色职业信息（职业名、职业属性附加属性）
       * 4、角色需要有一个动画模型
       * 5、与玩家互动的玩法（升级、转职、攻击等）
       */
      _export("Role", Role = (_dec = (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).register('Role'), _dec(_class = class Role extends (_crd && ecs === void 0 ? (_reportPossibleCrUseOfecs({
        error: Error()
      }), ecs) : ecs).Entity {
        constructor() {
          super(...arguments);
          // 数据层
          this.RoleModel = void 0;
          this.RoleModelBase = void 0;
          // 角色初始资质
          this.RoleModelJob = void 0;
          this.RoleModelLevel = void 0;
          // 业务层
          this.RoleChangeJob = void 0;
          // 转职
          this.RoleUpgrade = void 0;
          // 升级
          this.RoleMoveTo = void 0;
          // 移动
          // 视图层
          this.RoleView = void 0;
          // 动画
          this.RoleViewInfo = void 0;
        }

        // 属性界面
        init() {
          // 初始化实体常住 ECS 组件，定义实体特性
          this.addComponents(_crd && RoleModelComp === void 0 ? (_reportPossibleCrUseOfRoleModelComp({
            error: Error()
          }), RoleModelComp) : RoleModelComp, _crd && RoleModelBaseComp === void 0 ? (_reportPossibleCrUseOfRoleModelBaseComp({
            error: Error()
          }), RoleModelBaseComp) : RoleModelBaseComp, _crd && RoleModelJobComp === void 0 ? (_reportPossibleCrUseOfRoleModelJobComp({
            error: Error()
          }), RoleModelJobComp) : RoleModelJobComp, _crd && RoleModelLevelComp === void 0 ? (_reportPossibleCrUseOfRoleModelLevelComp({
            error: Error()
          }), RoleModelLevelComp) : RoleModelLevelComp);
        }
        /** 转职（ECS System处理逻辑，分享功能独立的业务代码） */


        changeJob(jobId) {
          var rcj = this.add(_crd && RoleChangeJobComp === void 0 ? (_reportPossibleCrUseOfRoleChangeJobComp({
            error: Error()
          }), RoleChangeJobComp) : RoleChangeJobComp);
          rcj.jobId = jobId;
        }
        /** 角色升级（升级只修改数据，通过MVVM级件自动绑定等级变化后的界面角色生命属性刷新） */


        upgrade(lv) {
          if (lv === void 0) {
            lv = 0;
          }

          var ru = this.add(_crd && RoleUpgradeComp === void 0 ? (_reportPossibleCrUseOfRoleUpgradeComp({
            error: Error()
          }), RoleUpgradeComp) : RoleUpgradeComp);
          ru.lv = lv;
        }
        /** 移动（ECS System处理逻辑，分享功能独立的业务代码）  */


        move(target) {
          var move = this.get(_crd && MoveToComp === void 0 ? (_reportPossibleCrUseOfMoveToComp({
            error: Error()
          }), MoveToComp) : MoveToComp) || this.add(_crd && MoveToComp === void 0 ? (_reportPossibleCrUseOfMoveToComp({
            error: Error()
          }), MoveToComp) : MoveToComp);
          move.target = target;
          move.node = this.RoleView.node;
          move.speed = 100;
        }

        destroy() {
          // 如果该组件对象是由ecs系统外部创建的，则不可回收，需要用户自己手动进行回收。
          this.remove(_crd && RoleViewComp === void 0 ? (_reportPossibleCrUseOfRoleViewComp({
            error: Error()
          }), RoleViewComp) : RoleViewComp);
          super.destroy();
        }
        /** 加载角色显示对象（cc.Component在创建后，添加到ECS框架中，使实体上任何一个ECS组件都可以通过 ECS API 获取到视图层对象 */


        load(parent, pos) {
          if (pos === void 0) {
            pos = Vec3.ZERO;
          }

          var node = (_crd && ViewUtil === void 0 ? (_reportPossibleCrUseOfViewUtil({
            error: Error()
          }), ViewUtil) : ViewUtil).createPrefabNode("game/battle/role");
          var mv = node.getComponent(_crd && RoleViewComp === void 0 ? (_reportPossibleCrUseOfRoleViewComp({
            error: Error()
          }), RoleViewComp) : RoleViewComp);
          this.add(mv);
          node.parent = parent;
          node.setPosition(pos);
        }
        /** 攻击（DEMO没有战斗逻辑，所以只播放一个动画） */


        attack() {
          this.RoleView.animator.setTrigger((_crd && RoleAnimatorType === void 0 ? (_reportPossibleCrUseOfRoleAnimatorType({
            error: Error()
          }), RoleAnimatorType) : RoleAnimatorType).Attack);
        }

      }) || _class)); // export class EcsRoleSystem extends ecs.System {
      //     constructor() {
      //         super();
      //         this.add(new RoleChangeJobSystem());
      //         this.add(new RoleUpgradeSystem());
      //     }
      // }


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=87246248cf71ef631db8094ca2c64bb2a415e3df.js.map