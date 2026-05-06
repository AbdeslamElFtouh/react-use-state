import { useState } from "react";
import styles from "./Card.module.css";


// DOMANDA: perchè è una soluzione sconsigliata ??
/* function Card({
    btn_title = 'Default Title',
    description = 'Default Description'
}) {
    const [show, setShow] = useState('');

    const btn_class = show ? 'btn-warning' : 'btn-primary';
    const content = show ? description : '';


    function click_handler(event) {
        event.preventDefault();
        setShow(content === '' ? description : '');
    }

    return (
        <div className="card">
            <div className="card-body">
                <button onClick={click_handler} className={`btn ${btn_class}`}>{btn_title}</button>
                <p>{content}</p>
            </div>
        </div>
    );
}
export default Card; */



function Card({
    btn_title = 'Default Title',
    description = 'Default Description'
}) {
    const [show, setShow] = useState(false);

    const btn_class = show ? 'btn-warning' : 'btn-primary';
    const content = show ? description : '';

    /* DOMANDA: event.preventDefault() inutile perchè non è submit? */
    function click_handler() {
        setShow(!show);
    }

    return (
        <div className="card">
            <div className="card-body">
                <button onClick={click_handler} className={`btn ${btn_class}`}>{btn_title}</button>
                <p>{content}</p>
            </div>
        </div>
    );
}
export default Card;
