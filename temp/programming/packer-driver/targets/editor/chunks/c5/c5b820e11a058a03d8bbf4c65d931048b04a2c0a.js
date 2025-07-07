System.register(["__unresolved_0", "cc"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, FrameEventData, AnimationEventHandler, _crd;

  function _reportPossibleCrUseOfAnimatorBase(extras) {
    _reporterNs.report("AnimatorBase", "../../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorBase", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAnimationPlayer(extras) {
    _reporterNs.report("AnimationPlayer", "../../../../../../extensions/oops-plugin-framework/assets/libs/animator/core/AnimatorBase", _context.meta, extras);
  }

  _export("AnimationEventHandler", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f0c5aeHTF5B9a7hg62tkEpe", "AnimationEventHandler", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-09-22 16:42:25
       * @LastEditors: dgflash
       * @LastEditTime: 2022-06-14 19:55:59
       */


      FrameEventData = class FrameEventData {
        constructor() {
          this.callback = void 0;
          this.target = void 0;
        }

      };
      /** 模型动作自定义事件逻辑 */

      _export("AnimationEventHandler", AnimationEventHandler = class AnimationEventHandler {
        constructor() {
          this.frameEvents = new Map();
          this.finishedEvents = new Map();
        }

        addFrameEvent(type, callback, target) {
          var data = new FrameEventData();
          data.callback = callback;
          data.target = target;
          this.frameEvents.set(type, data);
        }

        addFinishedEvent(type, callback, target) {
          var data = new FrameEventData();
          data.callback = callback;
          data.target = target;
          this.finishedEvents.set(type, data);
        }

        onFrameEventCallback(type, target) {
          var data = this.frameEvents.get(type);
          if (data) data.callback.call(data.target, type, target);
        }

        onFinishedCallback(target) {
          var data = this.finishedEvents.get(target.curStateName);
          if (data) data.callback.call(data.target, target.curStateName, target);
        }

        playAnimation(animName, loop) {}

        scaleTime(scale) {}

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=c5b820e11a058a03d8bbf4c65d931048b04a2c0a.js.map