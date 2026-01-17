import { Filters } from "../../../config/Filters";
import { Ranges } from "../range";
import { Size } from "../size";


import BannerFilter from "../../../assets/images/components-filter/banner-img.png"

import "./index.scss";

export const Filter = () => {
    return ( 
        <aside className="product-filter">
                <div className="product-filter-wrapper">
                    <h3 className="product-filter-title">Categories</h3>

                    <ul className="product-filter-list">
                        {
                            Filters.map((item) => (
                                <li className="product-filter-list-item" key={item.id}>
                                    <p className="product-filter-list-item__text">{item.text_item}</p>
                                    <h4 className="product-filter-list-item__count">({item.count})</h4>
                                </li>
                            ))
                        }
                    </ul>

                    <h3 className="product-filter-subtitle">Price Range</h3>
                    <Ranges/>

                    <h3 className="product-filter-subtitle">Size</h3>
                    <Size/>

                    <div className="product-filter-banner">
                        <img src={BannerFilter} className="product-filter-banner-img" alt="" />
                    </div>
                </div>

              
        </aside>
    )
}