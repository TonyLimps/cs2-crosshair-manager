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

    public getAllCrosshairItems(): CrosshairItem[] {
        return this.crosshairItems;
    }

    public deleteCrosshairItem(id: number) {
        if (this.latestId === 0) {
            throw new Error("不能删除全部准星");
        }
        this.crosshairItems.splice(id, 1);
        this.crosshairItems.slice(id).forEach(item => item.id--);
        this.latestId--;
    }
}