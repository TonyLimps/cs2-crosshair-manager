<script setup lang="ts">
import CrosshairsList from "@/components/CrosshairsList.vue";
import CrosshairSettings from "@/components/CrosshairSettings.vue";
import Operation from "@/components/Operation.vue";
</script>

<template>
    <div id="root">
        <div id="config">
            <div id="list">
                <CrosshairsList/>
            </div>
            <div id="operation">
                <Operation/>
            </div>
        </div>
        <div id="settings">
            <CrosshairSettings/>
        </div>
    </div>
</template>

<style>
@import url("@/styles/global.css");
</style>

<style scoped>
#root {
    display: flex;
    flex-direction: row;
    padding: 0 100px;
}
#config {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 300px;
    padding: 5px;
}
#list {
    flex:1;
}
#settings {
    flex: 1;
    padding: 5px 0;
}

#root {
    background-color: #1E1F22;
}
</style>
