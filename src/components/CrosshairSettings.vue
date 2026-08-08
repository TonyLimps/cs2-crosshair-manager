<script setup lang="ts">
import {ref, watch, computed} from "vue";
import {AppContext} from "@/scripts/AppContext.ts";
import {encodeCrosshair, decodeCrosshairShareCode} from "@/scripts/Util.ts";

const selectedCrosshairId = computed(() => AppContext.selectedCrosshairItemId);
watch(selectedCrosshairId, () => updateCrosshairCode());
const selectedCrosshairItem = computed(() => AppContext.data.getCrosshairItemById(AppContext.selectedCrosshairItemId));
const selectedCrosshairCode = ref(encodeCrosshair(selectedCrosshairItem.value.crosshair));

const dynamicSettingsDisplay = computed(() => {
    return selectedCrosshairItem.value.crosshair.style === 2 ? "flex" : "none";
});
function updateCrosshairCode() {
    selectedCrosshairCode.value = encodeCrosshair(selectedCrosshairItem.value.crosshair);
}
function applySettingsFromCode () {
    selectedCrosshairItem.value.crosshair = decodeCrosshairShareCode(selectedCrosshairCode.value);
}
</script>

<template>
<div id="crosshair-settings-container">
    <span id="crosshair-name">{{ selectedCrosshairItem.name }}</span>
    <div class="setting">
        <label>准星代码</label>
        <input class="setting-input" id="crosshair-code" v-model="selectedCrosshairCode" @blur="applySettingsFromCode" type="text">
    </div>
    <div class="setting">
        <label>准星风格</label>
        <select class="setting-input" v-model="selectedCrosshairItem.crosshair.style" @blur="updateCrosshairCode">
            <option :value="2">经典</option>
            <option :value="4" selected>经典静态</option>
            <option :value="5">原有设置</option>
        </select>
    </div>
    <div class="setting">
        <label>中心点</label>
        <select class="setting-input" v-model="selectedCrosshairItem.crosshair.centerDotEnabled" @blur="updateCrosshairCode">
            <option :value="false">否</option>
            <option :value="true">是</option>
        </select>
    </div>
    <div class="setting"><label>长度</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.length" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting"><label>粗细</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.thickness" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting"><label>间隙</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.gap" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting">
        <label>轮廓</label>
        <div>
            <input class="setting-input" v-model="selectedCrosshairItem.crosshair.outlineEnabled" @blur="updateCrosshairCode" type="checkbox">
            <input class="setting-input" v-model="selectedCrosshairItem.crosshair.outline" @blur="updateCrosshairCode" type="number" :disabled="!selectedCrosshairItem.crosshair.outlineEnabled">
        </div>
    </div>
    <div class="setting"><label>红色</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.red" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting"><label>绿色</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.green" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting"><label>蓝色</label><input class="setting-input" v-model="selectedCrosshairItem.crosshair.blue" @blur="updateCrosshairCode" type="number"></div>
    <div class="setting">
        <label>透明度</label>
        <div>
            <input class="setting-input" v-model="selectedCrosshairItem.crosshair.alphaEnabled" @blur="updateCrosshairCode" type="checkbox">
            <input class="setting-input" v-model="selectedCrosshairItem.crosshair.alpha" @blur="updateCrosshairCode" type="number" :disabled="!selectedCrosshairItem.crosshair.alphaEnabled">
        </div>
    </div>
    <div class="setting">
        <label>T形准星</label>
        <select class="setting-input" v-model="selectedCrosshairItem.crosshair.tStyleEnabled" @blur="updateCrosshairCode">
            <option :value="false">否</option>
            <option :value="true">是</option>
        </select>
    </div>
    <div class="setting" :style="'display:'+dynamicSettingsDisplay">
        <label>扩散距离</label>
        <input class="setting-input" v-model="selectedCrosshairItem.crosshair.splitDistance" @blur="updateCrosshairCode" type="number">
    </div>
    <div class="setting" :style="'display:'+dynamicSettingsDisplay">
        <label>内部扩散</label>
        <input class="setting-input" v-model="selectedCrosshairItem.crosshair.innerSplitAlpha" @blur="updateCrosshairCode" type="number">
    </div>
    <div class="setting" :style="'display:'+dynamicSettingsDisplay">
        <label>外部扩散</label>
        <input class="setting-input" v-model="selectedCrosshairItem.crosshair.outerSplitAlpha" @blur="updateCrosshairCode" type="number">
    </div>
    <div class="setting" :style="'display:'+dynamicSettingsDisplay">
        <label>扩散范围比例</label>
        <input class="setting-input" v-model="selectedCrosshairItem.crosshair.splitSizeRatio" @blur="updateCrosshairCode" type="number">
    </div>
</div>
</template>

<style scoped>
@import url("@/styles/normallize.css");
@import url("@/styles/common.css");

#crosshair-settings-container {
    display: flex;
    flex-direction: column;
}
#crosshair-name {
    margin: 2px 5px;
    font-size: 25px;
}
.setting {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin: 2px 5px;
}
.setting div{
    display: flex;
}
.setting input[type=number], .dynamic-setting input[type=number] {
    width: 40px;
}
#crosshair-code {
    width: 290px;
}

#crosshair-settings-container {
    background-color: #1E1F22;
}
</style>