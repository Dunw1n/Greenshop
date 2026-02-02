import axios from "axios"
import { MAIN_API_URL } from "../../constants";


const RequestGetBlog = async (BASE_URL: string) => {
    try {
        const { data } = await axios.get(`${MAIN_API_URL}${BASE_URL}`);
        return data
    } catch(err) {
        console.log("Error Api", err)
    }
}


export {RequestGetBlog}