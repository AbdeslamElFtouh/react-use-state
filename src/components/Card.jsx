import { useState } from "react";
import styles from "./Card.module.css";

function Card({
    btn_title = 'Default Title',
    description = 'Default Description' 
}) {
    const btn_class = 'btn-primary';

    return (
        <div className="card">
            <div className="card-body">
                <button className={`btn ${btn_class}`}>{btn_title}</button>
                <p>{description}</p>
            </div>
        </div>
    );
}
export default Card;
