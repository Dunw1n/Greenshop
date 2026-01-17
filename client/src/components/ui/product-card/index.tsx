
import "./index.scss";

import { useProductStore } from "../../../store/useProductStore";
import { useEffect } from "react";
import { NavigationProduct, ProductItem, TopSort } from "../../widgets";
import { PRODUCT_BASE_URL } from "../../../constants";


export const ProductCard = () => {
    const { data, loading, error, onResponseProduct } = useProductStore();

    useEffect(() => {
        onResponseProduct(PRODUCT_BASE_URL);
    }, []);

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div>Ошибка: {error}</div>;


    const contentCard = loading ? null : data.map((product) => {
        return (
            <ProductItem 
                id={product.id} 
                img_product={product.img_product} 
                name_product={product.name_product} 
                price_product={product.price_product} 
            />
        )
    });
 
    return (
        <div className="product-wrapper">
            <TopSort/>

            <div className="product-cards">
                { contentCard }
            </div>

            <NavigationProduct/>
        </div>          
    )
}