import { Filters } from "../../../config/Filters";
import { Ranges } from "../range";
import { Size } from "../size";


import BannerFilter from "../../../assets/images/components-filter/banner-img.png"

import "./index.scss";

export const Filter = () => {
    return ( 
        <aside className="filter">
            <div className="container">
                <div className="filter-wrapper">
                    <h3 className="filter-title">Categories</h3>

                    <ul className="filter-list">
                        {
                            Filters.map((item) => (
                                <li className="filter-list-item" key={item.id}>
                                    <p className="filter-list-item__text">{item.text_item}</p>
                                    <h4 className="filter-list-item__count">({item.count})</h4>
                                </li>
                            ))
                        }
                    </ul>

                    <h3 className="filter-subtitle">Price Range</h3>
                    <Ranges/>

                    <h3 className="filter-subtitle">Size</h3>
                    <Size/>

                   
                </div>

              <div className="filter-banner">
                        <img src={BannerFilter} className="filter-banner-img" alt="" />
                    </div>
            </div>
        </aside>
    )
}