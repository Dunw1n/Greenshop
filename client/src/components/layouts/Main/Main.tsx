import { Addition, Blog } from "../../ui";
import { ProductCard } from "../../ui/product-card";
import { Slider } from "../../widgets";
import { Filter } from "../../widgets/filter";
import "./Main.scss";

export const Main = () => {
    return (
        <>
            <main>
                <Slider/>
                <div className="product">
                        <div className="container">
                            <div className="product-container">
                                <Filter/>
                                <ProductCard/>
                            </div>
                        </div>
                </div>


                <Addition/>
                <Blog/>
            </main>
        </>
    )
}