import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

//单例模式基类
@ccclass('SingletonMgr')
export abstract class SingletonMgr<T extends SingletonMgr<T>> {
    private static readonly instaces = new WeakMap<Function, any>();

    protected constructor() {
        const actualClass = new.target;
        if (SingletonMgr.instaces.has(actualClass)) {
            throw new Error(`An instance of ${actualClass.name} already exists`);
        }
        SingletonMgr.instaces.set(actualClass, this);
    }

    public static getInstance<T extends SingletonMgr<T>>(this: new () => T): T {
        if (!SingletonMgr.instaces.has(this)) {
            SingletonMgr.instaces.set(this, Reflect.construct(this, []));
        }
        return SingletonMgr.instaces.get(this) as T;
    }

    public static destroyInstance<T extends SingletonMgr<T>>(this: new () => T): void {
        SingletonMgr.instaces.delete(this);
    }

    public static hasInstance<T extends SingletonMgr<T>>(this: new () => T): boolean {
        return SingletonMgr.instaces.has(this);
    }

}


