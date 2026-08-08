import {ref} from "vue";
import {DataService} from "@/scripts/DataService.ts";

export class AppContext {
    private static _data = ref(new DataService());
    private static _selectedCrosshairItemId = ref(0);

    static get data() {
        return AppContext._data.value;
    }

    static get selectedCrosshairItemId() {
        return this._selectedCrosshairItemId.value;
    }

    static set selectedCrosshairItemId(id:number) {
        this._selectedCrosshairItemId.value = id;
    }
}