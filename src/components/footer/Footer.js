import './style.css';

import vk_icon from './../../img/icons/vk.svg';
import tg_icon from './../../img/icons/tg.svg';
import git_icon from './../../img/icons/git.svg';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__wrapper">
                    <ul className="social">
                        <li className="social__item"><a href="https://t.me/Konstantin_Popov5" target="_blank"><img className="social__item-icon" src={tg_icon} alt="Icon" /></a></li>
                        <li className="social__item"><a href="https://vk.com/kostyann5" target="_blank"><img className="social__item-icon" src={vk_icon} alt="Icon" /></a></li>
                        <li className="social__item"><a href="https://github.com/PopovKonstantin05" target="_blank"><img className="social__item-icon" src={git_icon} alt="Icon" /></a></li>
                    </ul>
                    <div className="copyright">
                        <p className="copyright__text">Moscow, Russia ©2025</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer