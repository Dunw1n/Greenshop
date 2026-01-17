import { ChevronLeft, ChevronRight } from "lucide-react"
import "./index.scss";

export const NavigationProduct = () => {
    return (
        <div className="product-navigation">
            <div className="product-navigation-wrapper">
                <div className="product-navigation-arrow product-navigation-arrow__left">
                    <ChevronLeft />
                </div>
                
                <ul className="product-navigation-list">
                    <li className="product-navigation-list__item product-navigation-list__item_active">1</li>
                    <li className="product-navigation-list__item">2</li>
                    <li className="product-navigation-list__item">3</li>
                    <li className="product-navigation-list__item">4</li>
                </ul>

                <div className="product-navigation-arrow product-navigation-arrow__right">
                    <ChevronRight />
                </div>
            </div>
        </div>
    )
}