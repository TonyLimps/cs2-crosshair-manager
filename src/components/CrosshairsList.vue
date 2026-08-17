<script setup lang="ts">
import {nextTick, ref} from "vue";
import {AppContext} from "@/scripts/AppContext.ts"

const DEFAULT_CROSSHAIR_NAME = "new_crosshair";

const crosshairNameInputs = ref<Map<number, HTMLInputElement>>(new Map());
const crosshairItems = ref(AppContext.data.getAllCrosshairItems());
const editingItemId = ref(-1);
const mouseOnItemId = ref(-1);

function setInputRef(id:number, ref: HTMLInputElement | null ) {
    if(ref === null){
        crosshairNameInputs.value.delete(id);
    }
    crosshairNameInputs.value.set(id, ref!);
}
async function onCrosshairItemDoubleClick(id: number) {
    editingItemId.value = id;
    await nextTick();
    const input = crosshairNameInputs.value.get(id)!;
    input.focus();
    input.select();
}
function onDeleteCrosshairItemClick(id: number) {
    const selected = AppContext.selectedCrosshairItemId.value;
    const latest = AppContext.data.getLatestId();
    if(selected > id || selected === latest) {
        AppContext.selectedCrosshairItemId.value -= 1;
    }
    try{
        AppContext.data.deleteCrosshairItem(id);
    } catch(e) {
        alert(e);
    }
}
AppContext.data.createCrosshair(DEFAULT_CROSSHAIR_NAME);
</script>
<template>
<div id="crosshairs-container">
    <div class="crosshair-item div-button"
        v-for="item in crosshairItems"
        @dblclick="onCrosshairItemDoubleClick(item.id)"
        :data-selected="item.id === AppContext.selectedCrosshairItemId.value"
        :key="item.id">
        <div class="crosshair-item-content"
             v-if="item.id !== editingItemId"
             @mouseenter="mouseOnItemId = item.id"
             @mouseleave="mouseOnItemId = -1">
            <div class="delete-crosshair-item"
                :data-show="mouseOnItemId === item.id"
                @click="onDeleteCrosshairItemClick(item.id)">
            </div>
            <span class="crosshair-item-name" @click="AppContext.selectedCrosshairItemId.value = item.id">{{item.name}}</span>
        </div>
        <input class="crosshair-item-content-input"
            v-else
            v-model="item.name"
            :ref="(element) => setInputRef(item.id, element as HTMLInputElement)"
            maxlength="31"
            @blur="editingItemId = -1"/>
    </div>
    <div id="create-crosshair-item" class="div-button" @click="AppContext.data.createCrosshair(DEFAULT_CROSSHAIR_NAME)">+</div>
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
.crosshair-item-content{
    display: flex;
    flex-direction: row-reverse;
    flex: 1;
    align-items: center;
}
.crosshair-item-name {
    flex: 1;
    padding: 0 0 0 25px;
}
.crosshair-item-name, .crosshair-item-content-input{
    font-size: 18px;
    text-align: center;
}
.delete-crosshair-item {
    width: 25px;
    height: 25px;
}
.delete-crosshair-item[data-show="true"]{
    opacity: 1;
}
.delete-crosshair-item[data-show="false"]{
    opacity: 0;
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
.delete-crosshair-item {
    box-shadow: 0 0 0 2px #0099FF;
    background-image: url("/delete.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transition: opacity 0.2s ease;
    cursor: pointer;
}

</style>