import axios from "axios";

const commonApi=(reqMethod,reqUrl,reqHeader,reqData)=>{
    const config={
        data:reqData,
        method:reqMethod,
        url:reqUrl,
        headers:reqHeader?reqHeader:{"Content-Type":"application/json"}

    }
    return axios(config)
}
export default commonApi