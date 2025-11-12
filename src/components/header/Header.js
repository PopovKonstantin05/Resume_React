import './style.css';
import photo from './../../img/profile/photo.png';

function Header () {
    return (
        <header className="header">
            <div className="header__wrapper">
                <img src={photo} alt="Фото профиля" className="header__photo" />
                <h1 className="header__title">
                    <strong>My name is <em>Popov Konstantin</em>, 22 y.o.</strong><br />
                    <p>I am a junior frontend developer</p>
                </h1>
                <div className="header__text">
                    <p>Main features - desire to learn new things,<br />responsibility for the work done</p>
                </div>
            </div>
        </header>
    )
}

export default Header;