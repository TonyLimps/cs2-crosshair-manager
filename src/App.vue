<script setup lang="ts">
import CrosshairsList from "@/components/CrosshairsList.vue";
import CrosshairSettings from "@/components/CrosshairSettings.vue";
import Operation from "@/components/Operation.vue";
import {onMounted} from "vue";
import {invoke} from "@tauri-apps/api/core";
import {GamePath} from "@/scripts/model/GamePath.ts"
import {AppContext} from "@/scripts/AppContext.ts";

onMounted(() => {
    invoke<GamePath>('get_cs2_path').then((path) => {
        console.log(path);
        AppContext.gamePath.value = path;
    });
});
</script>

<template>
    <div id="root">
        <div id="config">
            <div id="list">
                <CrosshairsList/>
            </div>
            <div id="settings">
                <CrosshairSettings/>
            </div>
        </div>
        <div id="operation">
            <Operation/>
        </div>
    </div>
</template>

<style>
@import url("@/styles/global.css");
</style>

<style scoped>
#root {
    display: flex;
    flex-direction: column;
    padding: 5px;
}
#config {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
#list {
    width: 300px;
}
#settings {
    flex:1;
    padding: 5px 0;
}

#root {
    background-color: #1E1F22;
}
</style>
