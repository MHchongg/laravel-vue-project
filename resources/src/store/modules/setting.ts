import { defineStore } from "pinia";
import { SettingState } from "@/types/setting";

const useSettingStore = defineStore('setting', {
    state: (): SettingState => ({
        isCollapse: false,
    })
});

export default useSettingStore;