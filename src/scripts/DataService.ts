import {Crosshair} from "./model/Crosshair.ts"
import {CrosshairItem} from "./model/CrosshairItem.js";

export class DataService {
    private crosshairItems: CrosshairItem[];
    private latestId: number;

    public constructor() {
        this.crosshairItems = [];
        this.latestId = -1;
    }

    public createCrosshair(name: string): Crosshair {
        const crosshair = new Crosshair();
        this.crosshairItems.push(new CrosshairItem(++this.latestId,name,crosshair));
        return crosshair;
    }

    public getLatestId(): number {
        return this.latestId;
    }

    public getCrosshairItemById(id: number): CrosshairItem {
        const item = this.crosshairItems[id];
        if(!item){
            throw new Error(`准星ID不存在: ${id}`);
        }
        return item!;
    }

    public getCrosshairItemByName(name: string): CrosshairItem {
        const item = this.crosshairItems.find(i => i.name === name);
        if(!item){
            throw new Error(`准星名称不存在: ${name}`);
        }
        return item!;
    }

    public getAllCrosshairItems(): CrosshairItem[] {
        return this.crosshairItems;
    }
}