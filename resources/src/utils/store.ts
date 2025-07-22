import useAuthStore from "@/store/modules/auth";
import useSettingStore from "@/store/modules/setting";
import useUserStore from "@/store/modules/user";

export const resetAllStores = () => {
    useAuthStore().$reset();
    useSettingStore().$reset();
    useUserStore().$reset();
}