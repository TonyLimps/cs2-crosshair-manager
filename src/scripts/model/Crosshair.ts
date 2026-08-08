// Copyright (c) 2017-present AkiVer
// Modified by Tony Limps from https://github.com/akiver/csgo-sharecode/blob/main/src/index.ts
export class Crosshair {
    public length: number;
    public red: number;
    public green: number;
    public blue: number;
    public gap: number;
    public alphaEnabled: boolean;
    public alpha: number;
    public outlineEnabled: boolean;
    public outline: number;
    public color: number;
    public thickness: number;
    public centerDotEnabled: boolean;
    public splitDistance: number;
    public followRecoil: boolean; // CS2 only, always false with CS:GO
    public fixedCrosshairGap: number;
    public innerSplitAlpha: number;
    public outerSplitAlpha: number;
    public splitSizeRatio: number;
    public tStyleEnabled: boolean;
    public deployedWeaponGapEnabled: boolean;
    /**
     * CS:GO
     * 0 => Default
     * 1 => Default static
     * 2 => Classic
     * 3 => Classic dynamic
     * 4 => Classic static
     */
    /**
     * CS2
     * 0 to 3 => Classic
     * 4 => Classic static
     * 5 => Legacy
     */
    public style: number;
    public constructor() {
        this.gap = -2.2;
        this.outline = 1.0;
        this.red = 0;
        this.green = 255;
        this.blue = 0;
        this.alpha = 200;
        this.splitDistance = 3;
        this.followRecoil = false;
        this.fixedCrosshairGap = 3.0;
        this.color = 5;
        this.outlineEnabled = false;
        this.innerSplitAlpha = 0.0;
        this.outerSplitAlpha = 1.0;
        this.splitSizeRatio = 1.0;
        this.thickness = 0.6;
        this.centerDotEnabled = false;
        this.deployedWeaponGapEnabled = true;
        this.alphaEnabled = false;
        this.tStyleEnabled = false;
        this.style = 4;
        this.length = 3.9;
    };
}