import { Sizes } from "../../../config";
import "./index.scss";


export const Size = () => {
    return (
        <ul className="filter-sizes">
                 {
                    Sizes.map((item) => (
                        <li className="filter-sizes-item" key={item.id}>
                            <p className="filter-sizes-item__text">{item.text_item}</p>
                            <h4 className="filter-sizes-item__count">({item.count})</h4>
                        </li>
                    ))
                }
        </ul>
    )
}