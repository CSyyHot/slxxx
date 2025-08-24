/*
 * @Date: 2021-08-12 09:33:37
 * @LastEditors: dgflash
 * @LastEditTime: 2022-11-11 17:41:53
 */

import { LayerType } from "db://oops-framework/core/gui/layer/LayerEnum";
import { UIConfig } from "db://oops-framework/core/gui/layer/UIConfig";
import { BundleName } from "../../../common/GameConfig";


/** 界面唯一标识（方便服务器通过编号数据触发界面打开） */
export enum UIID {
    /** 资源加载界面 */
    Loading = 1,
    /** 提示弹出窗口 */
    Alert,
    /** 确认弹出窗口 */
    Confirm,
    /** DEMO */
    Demo,
    /** 角色信息 */
    Demo_Role_Info,
    /** 大厅界面 */
    UI_Hall,
    /** 游戏界面 */
    UI_Game,
    /** 游戏结算 */
    UI_Result,
    /** 设置 */
    UI_Setting,
    /** 收集界面 */
    UI_Collect,
}

/** 打开界面方式的配置数据 */
export var UIConfigData: { [key: number]: UIConfig } = {
    [UIID.Loading]: { layer: LayerType.UI, prefab: "loading/prefab/loading", bundle: "resources" },
    [UIID.Alert]: { layer: LayerType.Dialog, prefab: "common/prefab/alert", mask: true },
    [UIID.Confirm]: { layer: LayerType.Dialog, prefab: "common/prefab/confirm", mask: true },
    [UIID.Demo]: { layer: LayerType.UI, prefab: "gui/prefab/demo" },
    [UIID.Demo_Role_Info]: { layer: LayerType.UI, prefab: "gui/prefab/role_info" },
    [UIID.UI_Game]: { layer: LayerType.UI, prefab: "prefabs/UI_Game", mask: true , bundle:'game' },
    [UIID.UI_Hall]: { layer: LayerType.UI, prefab: "prefabs/UI_Hall", mask: true , bundle:BundleName.Home },
    [UIID.UI_Result]: { layer: LayerType.PopUp, prefab: "prefabs/UI_Result", mask: true , bundle:'game' },
    [UIID.UI_Setting]: { layer: LayerType.Dialog, prefab: "common/prefab/UI_Setting", mask: true , bundle: "resources" },
    [UIID.UI_Collect]: { layer: LayerType.PopUp, prefab: "prefabs/UI_Collect", mask: true , bundle:'home' },
}