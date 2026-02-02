import { ArrowRight } from "lucide-react";
import type { IBlog } from "../../../types";
import type React from "react";

export const BlogItem: React.FC<IBlog> = ({ id, url_image, date_blog, name_blog, descr_blog }) => {
    return (
        <div className="blog-item" key={id}>
            <img className="blog-item-image" src={url_image} alt=""  />
            <h4 className="blog-item-date">{date_blog}</h4>
            <h3 className="blog-item-title">{name_blog}</h3>
            <p className="blog-item-descr">{descr_blog}</p>
            <div className="blog-item-link">
                <p className="blog-item-link__text">Read More</p>
                <ArrowRight />
            </div>
        </div>
    )
}