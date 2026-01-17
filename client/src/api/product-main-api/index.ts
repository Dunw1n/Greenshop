import axios from "axios"
import { PRODUCT_MAIN_API_URL } from "../../constants";


const RequestGetProduct = async (BASE_URL: string) => {
    try {
        const { data } = await axios.get(`${PRODUCT_MAIN_API_URL}${BASE_URL}`);
        return data
    } catch(err) {
        console.log("Error Api", err)
    }
}


export {RequestGetProduct}