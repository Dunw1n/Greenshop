import { RequestGetProduct } from "../api";
import {create} from "zustand"

const useProductStore = create((set) => ({
    data: [],
    loading: false,
    error: null,

    onResponseProduct: async (BASE_URL: string) => {
        set({ loading: true });

        const response = await RequestGetProduct(BASE_URL);
        set({ data: response, loading: false })
    }
}))


export { useProductStore }