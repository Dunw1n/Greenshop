import { Sizes } from "../../../config";
import "./index.scss";


export const Size = () => {
    return (
        <ul className="product-filter-sizes">
                 {
                    Sizes.map((item) => (
                        <li className="product-filter-sizes-item" key={item.id}>
                            <p className="product-filter-sizes-item__text">{item.text_item}</p>
                            <h4 className="product-filter-sizes-item__count">({item.count})</h4>
                        </li>
                    ))
                }
        </ul>
    )
}