<script setup lang="ts">
import {ref, useTemplateRef, nextTick, computed} from "vue";
import {generateConfigCode} from "@/scripts/Util.ts";
import {AppContext} from "@/scripts/AppContext.ts";
import {GamePathState} from "@/scripts/model/GamePath.ts";
import {invoke} from "@tauri-apps/api/core";

const gamePathColorMap: Record<GamePathState, string> = {
    [GamePathState.Finding]: "#0099FF",
    [GamePathState.Found]: "#6AAB73",
    [GamePathState.NotFound]: "#D64D5B"
};

const gamePath = AppContext.gamePath;
const gamePathColor = computed(() => gamePathColorMap[AppContext.gamePath.value.state]);

const bindKey = ref("");
const bindKeyInput = useTemplateRef<HTMLInputElement>("bind-key-input");

function onBindKeyInputKeyDown(event: KeyboardEvent) {
    let keyCode: number = event.keyCode;
    const keyCodeMap: Map<number, string> = new Map([
        [48, '0'],
        [49, '1'],
        [50, '2'],
        [51, '3'],
        [52, '4'],
        [53, '5'],
        [54, '6'],
        [55, '7'],
        [56, '8'],
        [57, '9'],
        [65, 'A'],
        [66, 'B'],
        [67, 'C'],
        [68, 'D'],
        [69, 'E'],
        [70, 'F'],
        [71, 'G'],
        [72, 'H'],
        [73, 'I'],
        [74, 'J'],
        [75, 'K'],
        [76, 'L'],
        [77, 'M'],
        [78, 'N'],
        [79, 'O'],
        [80, 'P'],
        [81, 'Q'],
        [82, 'R'],
        [83, 'S'],
        [84, 'T'],
        [85, 'U'],
        [86, 'V'],
        [87, 'W'],
        [88, 'X'],
        [89, 'Y'],
        [90, 'Z'],
        [8, 'Backspace'],
        [9, 'Tab'],
        [13, 'Enter'],
        [16, 'Shift'],
        [17, 'Ctrl'],
        [18, 'Alt'],
        [19, 'Pause'],
        [20, 'CapsLock'],
        [27, 'Esc'],
        [32, 'Space'],
        [33, 'PgUp'],
        [34, 'PgDn'],
        [35, 'End'],
        [36, 'Home'],
        [37, 'LeftArrow'],
        [38, 'UpArrow'],
        [39, 'RightArrow'],
        [40, 'DownArrow'],
        [45, 'Ins'],
        [46, 'Del'],
        [186, ';'],
        [187, '='],
        [188, ','],
        [189, '-'],
        [190, '.'],
        [191, '/'],
        [192, '~'],
        [219, '['],
        [220, '\\'],
        [221, ']'],
        [222, "'"],
        [96, 'KP_0'],
        [97, 'KP_1'],
        [98, 'KP_2'],
        [99, 'KP_3'],
        [100, 'KP_4'],
        [101, 'KP_5'],
        [102, 'KP_6'],
        [103, 'KP_7'],
        [104, 'KP_8'],
        [105, 'KP_9'],
        [106, 'KP_Multiply'],
        [107, 'KP_Plus'],
        [108, 'KP_Del'],
        [109, 'KP_Minus'],
        [110, 'KP_Del'],
        [111, 'KP_Divide'],
        [144, 'NumLock'],
        [112, 'F1'],
        [113, 'F2'],
        [114, 'F3'],
        [115, 'F4'],
        [116, 'F5'],
        [117, 'F6'],
        [118, 'F7'],
        [119, 'F8'],
        [120, 'F9'],
        [121, 'F10'],
        [122, 'F11'],
        [123, 'F12'],
    ]);
    let keyName: string = keyCodeMap.get(keyCode)!;
    if(event.location === 2) keyName = 'R'+keyName;
    bindKey.value = keyName;
    bindKeyInput.value!.blur();
}
async function installToGame() {
    if (bindKey.value === "") {
        alert("请绑定切换准星的按键");
        return;
    }
    const cfgScript = generateConfigCode(AppContext.data.getAllCrosshairItems(), bindKey.value);
    const result = await invoke<boolean>('install_to_game',{gamePath: AppContext.gamePath.value.path, cfgScript: cfgScript});
    alert(result);
}

async function uninstall() {
    const result = await invoke<boolean>('uninstall',{gamePath: AppContext.gamePath.value.path});
    alert(result);
}

</script>

<template>
    <div id="operation">
        <div id="bind-key">
            <label>切换准星按键：</label>
            <input id="bind-key-input" class="setting-input" ref="bind-key-input" :value="bindKey" @keydown="onBindKeyInputKeyDown" placeholder="选中并按键" readonly>
        </div>
        <div id="game-path-wrapper">
            <span>CS2游戏路径：<span id="game-path" :style="'color:'+gamePathColor">{{gamePath.path}}</span></span>

        </div>
        <div id="install" class="div-button" @click="installToGame">安装到游戏</div>
        <div id="uninstall" class="div-button" @click="uninstall">卸载</div>
    </div>
</template>

<style scoped>
@import url("@/styles/normallize.css");
@import url("@/styles/common.css");
#operation {
    display: flex;
    flex-direction: column;
    place-items: stretch;
    place-content: stretch;
    width: 300px;
}
#operation > div {
    margin: 2px;
}
#bind-key {
    display:flex;
    flex-direction: row;
}
#bind-key-input {
    text-align: center;
    flex: 1;
}
#game-path-wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
}

#operation {
    background-color: #1E1F22;
}
</style>