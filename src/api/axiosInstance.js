import axios from "axios";
import serverURL from "./serverURL";

const axiosInstance=axios.create({
    baseURL:serverURL,
    timeout:10000
})

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log(response);
        return response
    },
    (error)=>{
        console.log(error);
        return Promise.reject(error)
    }
)

export default axiosInstance