import axios from "axios";
import { API_URL } from "@/config/api.config.ts";
// import { getAccessTokenByRefresh } from "@/config/getAccessTokenByRefresh.ts";
// import store from "store2";
// import { saveTokenToChromeStorage } from "@/config/saveTokenToChromeStorage";

const instance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

instance.interceptors.request.use(async (config) => {
    // const checkToken = localStorage.getItem("auth-storage-patcher");
    // const token = checkToken ? JSON.parse(checkToken)?.state?.accessToken : null;

    // if (config.headers && token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // await saveTokenToChromeStorage(token);

    console.log("< REQUEST >", config.url, config.params, config.data);
    return config;
});


instance.interceptors.response.use(
    (config) => {
        return config;
    },
    async (error) => {
        console.log(error?.response?.data?.message || error.message);
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._isRetry) {
            originalRequest._isRetry = true;
            // await getAccessTokenByRefresh();
            return instance.request(originalRequest);
        }
        else if (originalRequest._isRetry && error.response.status === 401) {
            // store.remove("");
        }

        throw error?.response?.data || error.message;
    }
);

export default instance;
