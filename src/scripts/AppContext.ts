import {ref} from "vue";
import {DataService} from "@/scripts/DataService.ts";
import {GamePath, GamePathState} from "@/scripts/model/GamePath.ts";

export class AppContext {
    private static _data = ref(new DataService());
    public static selectedCrosshairItemId = ref(0);
    public static gamePath = ref(new GamePath("正在寻找...", GamePathState.Finding));
    // new GamePath("正在寻找...", GamePathState.Finding)
    // new GamePath("测试文本测试文本测试文本测试文本测试文本测试文本测试文本测试文本测试文本测试文本测试文本测试文本", GamePathState.Found)

    static get data() {
        return AppContext._data.value;
    }
}