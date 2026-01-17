import { Heart, Search, ShoppingCart } from "lucide-react"
import "./index.scss";

export const ProductItem = ({ id, img_product, name_product, price_product }) => {
    return (
        <div className="product-cards-item" key={id}>
            <div className="product-cards-item__image">
                <img src={img_product} alt="" />

                <div className="product-cards-item__panel" id="show-controls">
                    <button className="product-cards-item__panel_btn">
                        <ShoppingCart/>
                    </button>
                    <button className="product-cards-item__panel_btn">
                        <Heart />
                    </button>
                    <button className="product-cards-item__panel_btn">
                        <Search />
                    </button>
                </div>
            </div>
            
            <div className="product-cards-item__descr">
                <h3 className="product-cards-item__name">{name_product}</h3>
                <p className="product-cards-item__price">${price_product}.00</p>
            </div>
        </div> 
    )
}