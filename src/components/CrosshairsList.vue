<script setup lang="ts">
import {nextTick, ref} from "vue";
import {AppContext} from "@/scripts/AppContext.ts"

const DEFAULT_CROSSHAIR_NAME = "new_crosshair";

const crosshairNameInputs = ref<Map<number, HTMLInputElement>>(new Map());
const crosshairItems = ref(AppContext.data.getAllCrosshairItems());
const editingItemId = ref(-1);

function setInputRef( id:number, ref: HTMLInputElement | null ) {
    if(ref === null){
        crosshairNameInputs.value.delete(id);
    }
    crosshairNameInputs.value.set(id, ref!);
}
function onCrosshairItemClick(id: number) {
    AppContext.selectedCrosshairItemId.value = id;
}
async function onCrosshairItemDoubleClick(id: number) {
    editingItemId.value = id;
    await nextTick();
    const input = crosshairNameInputs.value.get(id)!;
    input.focus();
    input.select();
}
function exitEdit() {
    editingItemId.value = -1;
}
function onCreateCrosshairButtonClick() {
    AppContext.data.createCrosshair(DEFAULT_CROSSHAIR_NAME);
}

AppContext.data.createCrosshair(DEFAULT_CROSSHAIR_NAME);
</script>
<template>
<div id="crosshairs-container">
    <div class="crosshair-item div-button"
        v-for="item in crosshairItems"
        @click="onCrosshairItemClick(item.id)"
        @dblclick="onCrosshairItemDoubleClick(item.id)"
        :data-selected="item.id === AppContext.selectedCrosshairItemId.value">
        <span class="crosshair-item-content" v-if="item.id !== editingItemId">{{ item.name }}</span>
        <input class="crosshair-item-content-input"
            v-else
            v-model="item.name"
            :ref="(element) => setInputRef(item.id, element as HTMLInputElement)"
            maxlength="31"
            @blur="exitEdit"/>
    </div>
    <div id="create-crosshair" class="div-button" @click="onCreateCrosshairButtonClick">+</div>
</div>
</template>
<style scoped>
@import url("@/styles/common.css");
@import url("@/styles/normallize.css");
#crosshairs-container {
    display:flex;
    flex-direction: column;
}
.div-button {
    height: 25px;
    padding: 0;
    margin: 2px 2px;
}
.crosshair-item-content, .crosshair-item-content-input{
    font-size: 18px;
    text-align: center;
}

#crosshairs-container {
    background-color: #1E1F22;
}
.crosshair-item-content, .crosshair-item-content-input{
    color: #BABABA;
    background-color: rgba(0,0,0,0);
}
.crosshair-item[data-selected="true"] {
    background-color: #004C7F;
}
.crosshair-item[data-selected="true"] {
    box-shadow: 0 0 0 1px #0099FF;
}
.crosshair-item-content-input {
    border: none !important;
}
</style>