import "./Header.scss";

import { Logotype } from "../../widgets";
import { Navigation } from "../../../config";
import {LogOut, Menu, Search, Settings2, ShoppingCart} from "lucide-react";

export const Header = () => {
    return (
        <header className="header">
            <div className="container"> 
                <div className="header-labtop">
                    <div className="header-logo">
                        <Logotype/>
                    </div>

                    <div className="header-labtop-hamburger">
                        <Menu size={30} color="#46A358" />
                    </div>
                </div>
                
                <div className="header-wrapper">
                    <div className="header-logo">
                        <Logotype/>
                    </div>

                    <nav className="header-navigation">
                        <ul className="header-navigation-menu">
                            {
                                Navigation.map((link) => (
                                    <li key={link.id} className="header-navigation-item">
                                        <a href={link.href} className="header-navigation-link">{link.text_link}</a>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>

                    <div className="header-controls">
                        <div className="header-controls-attribute header-controls-search">
                            <Search />
                        </div>
                        <div className="header-controls-attribute header-controls-basked">
                            <span className="header-controls-basked__count">0</span>
                            <ShoppingCart />
                        </div>
                        <button className="header-controls-attribute header-controls-logout">
                            <LogOut />
                            <span className="header-controls-text">Login</span>
                        </button>
                    </div>
                </div>

                <div className="header-mobile">
                    <div className="header-mobile-wrapper">
                        <div className="header-mobile-field">
                            <Search color="#A5A5A5" />
                            <div contentEditable="true" className="header-mobile-field__input">Find your plants</div>
                        </div>

                        <div className="header-mobile-sort">
                            <Settings2 color="#ffffff" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}