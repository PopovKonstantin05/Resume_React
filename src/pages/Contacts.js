function Contacts() {
    return (
        <main className="section">
            <div className="container">
                <h1 className="title-1">Contacts</h1>
                <ul className="content-list">
                    <li className="content-list__item">
                        <h2 className="title-2">Location</h2>
                        <p>Moscow, Russia</p>
                    </li>
                    <li className="content-list__item">
                        <h2 className="title-2">Telegram / Whatsapp</h2>
                        <p><a href="tel:+79152151001">+7 (915) 215-10-01</a></p>
                    </li>
                    <li className="content-list__item">
                        <h2 className="title-2">Email</h2>
                        <p><a href="mailto:konstantinpopov_05@mail.ru">konstantinpopov_05@mail.ru</a></p>
                    </li>
                </ul>
            </div>
        </main>
    )
}

export default Contacts