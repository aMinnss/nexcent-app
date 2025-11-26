// import React from "react";
import header from '../assets/css/Header.module.scss'
import utils from '../assets/css/utils.module.scss'

function Header() {
    return(
        <header className={utils.bgColor}>
            <div className={`${header.container} ${utils.flexBetween}`}> 
                <div className={utils.flexStart}>
                    <img src="header-logo.png" alt="Nexcent-logo" />
                    <h1>Nexcent</h1>
                </div>
                <nav>
                    <ul className={header.headerNav}>
                        <li><a className={header.link} href="">Home</a></li>
                        <li><a className={header.link} href="">Service</a></li>
                        <li><a className={header.link} href="">Feature</a></li>
                        <li><a className={header.link} href="">Product</a></li>
                        <li><a className={header.link} href="">Testimonial</a></li>
                        <li><a className={header.link} href="">FAQ</a></li>
                    </ul>
                </nav>
                <div className={utils.flexStart}>
                    <button className={header.loginBtn}>Login</button>
                    <button className={header.signInBtn}>Sign up</button>
                </div>
            </div>
        </header>
    )
}

export default Header;