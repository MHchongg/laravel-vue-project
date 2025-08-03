import { ElNotification } from "element-plus";
import axios from "axios";

const notification = {
    error(error: any) {
        if (axios.isAxiosError(error)) {
            ElNotification({
                type: 'error',
                message: error.response?.data.message,
            });
        }
        else {
            console.error(error);
            ElNotification({
                type: 'error',
                message: 'Unexpected error',
            });
        }
    },
}

export default notification;