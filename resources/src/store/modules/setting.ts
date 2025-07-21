import { defineStore } from "pinia";
import { SettingState } from "@/types/setting";

const useSettingStore = defineStore('setting', {
    state: (): SettingState => ({
        isCollapse: false,
        refresh: false,
    })
});

export default useSettingStore;