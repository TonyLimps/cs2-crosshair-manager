import {Crosshair} from "@/scripts/model/Crosshair.ts";

export class CrosshairItem {
    _id: number;
    _name: string;
    _crosshair: Crosshair;

    public constructor(id: number, name: string, crosshair: Crosshair) {
        this._id = id;
        this._name = name;
        this._crosshair = crosshair;
    };

    public get id(): number {
        return this._id
    }

    public get name(): string {
        return this._name
    }

    public get crosshair(): Crosshair {
        return this._crosshair
    }

    public set id(id: number) {
        this._id = id;
    }

    public set name(name: string) {
        this._name = name
    }

    public set crosshair(crosshair: Crosshair) {
        this._crosshair = crosshair;
    }
}