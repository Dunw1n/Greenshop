import { ArrowDown, Heart, Search, ShoppingCart } from "lucide-react";
import "./index.scss";

import ImageCard from "../../../assets/images/components-product/image-1.png";

export const ProductCard = () => {
    return (
        <div className="product-wrapper">
            <div className="product-header">
                <ul className="product-header-tabs">
                    <li className="product-header-tabs__item">All Plants</li>
                    <li className="product-header-tabs__item">New Arrivals</li>
                    <li className="product-header-tabs__item">Sale</li>
                </ul>

                <div className="product-header-sort" >
                    <p className="product-header-sort__text">Short by:</p>
                    <div className="product-header-sort__sorted">
                        <p className="product-header-sort__sorted_select">Default sorting</p>
                        <ArrowDown />
                    </div>
                </div>
            </div>


            <div className="product-cards">

                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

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

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>
                <div className="product-cards-item">
                    <div className="product-cards-item__image">
                        <img src={ImageCard} alt="" />

                        <div className="product-cards-item__panel" id="show-controls">
                            <button className="product-cards-item__panel_btn">
                                <ShoppingCart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Heart />
                            </button>
                            <button className="product-cards-item__panel_btn">
                                <Search />
                            </button>
                        </div>
                    </div>

                    <h3 className="product-cards-item__name">Barberton Daisy</h3>
                    <p className="product-cards-item__price">$119.00</p>
                </div>

            </div>
        </div>          
    )
}