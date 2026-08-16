// Copyright (c) 2017-present AkiVer
// Modified by Tony Limps from https://github.com/akiver/csgo-sharecode/blob/main/src/index.ts

import type {Crosshair} from "@/scripts/model/Crosshair.ts";
import type {CrosshairItem} from "@/scripts/model/CrosshairItem.ts";

const DICTIONARY = 'ABCDEFGHJKLMNOPQRSTUVWXYZabcdefhijkmnopqrstuvwxyz23456789';
const DICTIONARY_LENGTH = BigInt(DICTIONARY.length);
const SHARECODE_PATTERN = /^CSGO(-?[\w]{5}){5}$/;

export class InvalidShareCode extends Error {
    public constructor() {
        super('Invalid Sharecode');
    }
}
function bytesToHex(bytes: number[]): string {
    return Array.from(bytes, (byte) => {
        return ('0' + (byte & 0xff).toString(16)).slice(-2);
    }).join('');
}

function stringToBytes(str: string): number[] {
    const bytes: number[] = [];

    for (let i = 0; i < str.length; i += 2) {
        bytes.push(parseInt(str.slice(i, i + 2), 16));
    }

    return bytes;
}

function uint8ToInt8(number: number) {
    return (number << 24) >> 24;
}

function sumArray(array: number[]) {
    return array.reduce((previousValue, value) => {
        return previousValue + value;
    }, 0);
}

function shareCodeToBytes(shareCode: string) {
    if (!shareCode.match(SHARECODE_PATTERN)) {
        throw new InvalidShareCode();
    }
    shareCode = shareCode.replace(/CSGO|-/g, '');
    const chars = Array.from(shareCode).reverse();
    let big = BigInt(0);
    for (let i = 0; i < chars.length; i++) {
        big = big * DICTIONARY_LENGTH + BigInt(DICTIONARY.indexOf(chars[i]!));
    }
    const str = big.toString(16).padStart(36, '0');
    return stringToBytes(str);
}

function bytesToShareCode(bytes: number[]) {
    const hex = bytesToHex(bytes);
    let total = BigInt(`0x${hex}`);
    let chars = '';
    let rem = BigInt(0);
    for (let i = 0; i < 25; i++) {
        rem = total % DICTIONARY_LENGTH;
        chars += DICTIONARY[Number(rem)];
        total = total / DICTIONARY_LENGTH;
    }

    return `CSGO-${chars.slice(0, 5)}-${chars.slice(5, 10)}-${chars.slice(10, 15)}-${chars.slice(15, 20)}-${chars.slice(20, 25,)}`;
}

export function decodeCrosshairShareCode(shareCode: string): Crosshair {
    const bytes = shareCodeToBytes(shareCode);
    const size = sumArray(bytes.slice(1)) % 256;

    if (bytes[0]! !== size) {
        throw new InvalidShareCode();
    }

    return {
        gap: uint8ToInt8(bytes[2]!!) / 10,
        outline: bytes[3]!! / 2,
        red: bytes[4]!!,
        green: bytes[5]!!,
        blue: bytes[6]!,
        alpha: bytes[7]!,
        splitDistance: bytes[8]!! & 7,
        followRecoil: ((bytes[8]! >> 4) & 8) === 8,
        fixedCrosshairGap: uint8ToInt8(bytes[9]!) / 10,
        color: bytes[10]! & 7,
        outlineEnabled: (bytes[10]! & 8) === 8,
        innerSplitAlpha: (bytes[10]! >> 4) / 10,
        outerSplitAlpha: (bytes[11]! & 0xf) / 10,
        splitSizeRatio: (bytes[11]! >> 4) / 10,
        thickness: bytes[12]! / 10,
        centerDotEnabled: ((bytes[13]! >> 4) & 1) === 1,
        deployedWeaponGapEnabled: ((bytes[13]! >> 4) & 2) === 2,
        alphaEnabled: ((bytes[13]! >> 4) & 4) === 4,
        tStyleEnabled: ((bytes[13]! >> 4) & 8) === 8,
        style: (bytes[13]! & 0xf) >> 1,
        length: bytes[14]! / 10,
    };
}

export function encodeCrosshair(crosshair: Crosshair): string {
    const bytes: number[] = [0, 1, (crosshair.gap * 10) & 0xff, crosshair.outline * 2, crosshair.red, crosshair.green, crosshair.blue, crosshair.alpha, (crosshair.splitDistance & 7) | (Number(crosshair.followRecoil) << 7), (crosshair.fixedCrosshairGap * 10) & 0xff, (crosshair.color & 7) | (Number(crosshair.outlineEnabled) << 3) | ((crosshair.innerSplitAlpha * 10) << 4), (crosshair.outerSplitAlpha * 10) | ((crosshair.splitSizeRatio * 10) << 4), crosshair.thickness * 10, (crosshair.style << 1) | (Number(crosshair.centerDotEnabled) << 4) | (Number(crosshair.deployedWeaponGapEnabled) << 5) | (Number(crosshair.alphaEnabled) << 6) | (Number(crosshair.tStyleEnabled) << 7), crosshair.length * 10, 0, 0, 0,];
    bytes[0] = sumArray(bytes) & 0xff;
    return bytesToShareCode(bytes);
}

export function generateConfigCode(crosshairs: CrosshairItem[], key: string): string {
    const lines: string[] = [];

    crosshairs.forEach(item => {
        const identifier = item.name+item.id.toString();
        const crosshair = item.crosshair;
        lines.push(generateCrosshairConfigCode(crosshair, identifier));
    });
    const length = crosshairs.length;
    for(let i = 0; i < length - 1; i++){
        lines.push(`alias "${crosshairs[i]!.name+crosshairs[i]!.id}" "_${crosshairs[i]!.name+crosshairs[i]!.id}; bind ${key} ${crosshairs[i+1]!.name+crosshairs[i+1]!.id}"`);
    }
    lines.push(`alias "${crosshairs[length-1]!.name+crosshairs[length-1]!.id}" "_${crosshairs[length-1]!.name+crosshairs[length-1]!.id}; bind ${key} ${crosshairs[0]!.name+crosshairs[0]!.id}"`);
    lines.push(`bind ${key} ${crosshairs[0]!.name+crosshairs[0]!.id}`);
    return lines.join("\n");
}

export function generateCrosshairConfigCode(crosshair: Crosshair, identifier: string): string {
    return `alias "${identifier}_shape" "cl_crosshairstyle ${crosshair.style};cl_crosshairdot ${crosshair.centerDotEnabled};cl_crosshairsize ${crosshair.length};cl_crosshairthickness ${crosshair.thickness};cl_crosshairgap ${crosshair.gap};cl_crosshair_drawoutline ${crosshair.outlineEnabled};cl_crosshair_outlinethickness ${crosshair.outline};cl_crosshair_t ${crosshair.tStyleEnabled};"\n`+
    `alias "${identifier}_color" "cl_crosshaircolor ${crosshair.color};cl_crosshaircolor_r ${crosshair.red};cl_crosshaircolor_g ${crosshair.green};cl_crosshaircolor_b ${crosshair.blue};cl_crosshairusealpha ${crosshair.alphaEnabled};cl_crosshairalpha ${crosshair.alpha};"\n`+
    `alias "${identifier}_dynamic" "cl_crosshair_dynamic_splitdist ${crosshair.splitDistance};cl_crosshair_dynamic_splitalpha_innermod ${crosshair.innerSplitAlpha};cl_crosshair_dynamic_splitalpha_outermod ${crosshair.outerSplitAlpha};cl_crosshair_dynamic_maxdist_splitratio ${crosshair.splitSizeRatio};"\n`+
    `alias "_${identifier}" "${identifier}_shape;${identifier}_color;${identifier}_dynamic"\n`;

}