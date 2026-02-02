import { ArrowDown, LayoutDashboard } from "lucide-react"
import "./index.scss";


export const TopSort = () => {
    return (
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

            <div className="product-header-dashboard mobile-dashboard">
                <h3 className="product-header-dashboard__text">Sorting</h3>
                <LayoutDashboard color="#3d3d3d" size={22}/>
            </div>
        </div>
    )
}