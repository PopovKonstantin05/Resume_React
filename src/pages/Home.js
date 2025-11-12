import Header from './../components/header/Header.js'

function Home() {
    return (
        <div>
            <Header />

            <main className="section">
                <div className="container">
                    <h1 className="title-1">Education</h1>
                    <ul className="content-list">
                        <li className="content-list__item">
                            <h2 className="title-2">2020-2024</h2>
                            <p>Bachelor’s degree in Information Systems and Technology<br />Institute of Cybersecurity and Digital Technologies of RTU MIREA University</p>
                        </li>
                        <li className="content-list__item last">
                            <h2 className="title-2">2024-2026</h2>
                            <p>Master’s degree in Information Systems and Technology<br />Institute of Cybersecurity and Digital Technologies of RTU MIREA University</p>
                        </li>
                    </ul>
                    <h1 className="title-1">Skills</h1>
                    <ul className="content-list">
                        <li className="content-list__item">
                            <h2 className="title-2">Frontend</h2>
                            <p>HTML, CSS, JavaScript, ReactJS (hooks useState, useEffect, useMemo, useRef, useContext; React Router; Context API)</p>
                        </li>
                        <li className="content-list__item">
                            <h2 className="title-2">Other skills</h2>
                            <p>Git, SQL, Figma, NPM, Node.js, English language (B1), Algorithms and Data structures, Basic concepts of network technologies</p>
                        </li>
                    </ul>
                </div>
            </main>
        </div>
        
    )
}

export default Home