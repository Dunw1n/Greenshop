import { ArrowRight } from "lucide-react"
import "./index.scss";

import OneProduct from "@assets/images/components-addition/one-product.png"
import TwoProduct from "@assets/images/components-addition/two-product.png"


export const Addition = () => {
    return (
        <div className="addition">
            <div className="container">

                <div className="addition-wrapper">

                    <div className="addition-item">
                        <div className="addition-item-image">
                            <img src={OneProduct} alt="" />

                        </div>
                        <div className="addition-item-text">
                            <h3 className="addition-item-text__title">Summer cactus & <br/> succulents</h3>
                            <p className="addition-item-text__descr">We are an online plant shop offering a wide range of cheap and trendy plants</p>
                            <button className="addition-item-text__btn">
                                <p className="addition-item-text__btn_descr">Find More</p>
                                <ArrowRight color="#ffffff"/>
                            </button>
                        </div>
                    </div>

                    <div className="addition-item">
                        <div className="addition-item-image">
                            <img src={TwoProduct} alt="" />
                        </div>
                        <div className="addition-item-text">
                            <h3 className="addition-item-text__title">Summer cactus & <br/> succulents</h3>
                            <p className="addition-item-text__descr">We are an online plant shop offering a wide range of cheap and trendy plants</p>
                            <button className="addition-item-text__btn">
                                <p className="addition-item-text__btn_descr">Find More</p>
                                <ArrowRight color="#ffffff"/>
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}