import { useState } from "react";
import styles from "./Card.module.css";

function Card() {

    const btn_class = 'btn-primary';

    return (
        <div className="card">
            <div className="card-body">
                <button className={`btn ${btn_class}`}>HTML</button>
                <p>Descrizione</p>
            </div>
        </div>
    );
}
export default Card;
