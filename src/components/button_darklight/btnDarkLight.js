import { useEffect, useRef } from "react";

import "./style.css";
import { useLocalStorage } from "../../utils/useLocalStorage";
import detectDarkMode from "../../utils/detectDarkMode";

import light from '../../img/icons/light.svg';
import dark from '../../img/icons/dark.svg';

function BtnDarkLight() {

    const btnRef = useRef();
    const [darkMode, setDarkMode] = useLocalStorage('darkMode', detectDarkMode());

    useEffect(() => {
        if(darkMode === 'dark') {
            document.body.classList.add('dark');
            btnRef.current.classList.add('dark-mode-button--active');
        } else {
            document.body.classList.remove('dark');
            btnRef.current.classList.remove('dark-mode-button--active');
        }
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode((currentValue) => {
            return currentValue === 'light' ? 'dark' : 'light';
        });
    }

    return(
        <button ref={btnRef} className="dark-mode-button" onClick={toggleDarkMode}>
            <img src={light} alt="Light mode" className="dark-mode-button__icon" />
            <img src={dark} alt="Dark mode" className="dark-mode-button__icon" />
        </button>
    );
}

export default BtnDarkLight;