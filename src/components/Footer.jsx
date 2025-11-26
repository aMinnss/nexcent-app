import React from "react";

import footer from '../assets/css/Footer.module.scss'
import utils from '../assets/css/utils.module.scss'

function Footer() {
    return (
        <footer className={footer.bg}>
            <div className={`${footer.container} ${utils.flexBetween}`}>
                <div className={footer.textAlign}>
                    <div className={utils.flexStart}>
                        <img src="footer-logo.png" alt="Nexcent-logo" />
                        <h2 className={`${footer.whiteColor} ${footer.size}`}>Nexcent</h2>
                    </div>
                    <div className={`${footer.whiteText} ${utils.mb30}`}>
                        <p>Copyright © 2020 Nexcent ltd.</p>
                        <p>All rights reserved</p>
                    </div>
                    <div className={`${utils.flexBetween} ${footer.imgGap}`}>
                        <img src="footer-instagram.png" alt="instagram" />
                        <img src="footer-dribbble.png" alt="dribbble" />
                        <img src="footer-twitter.png" alt="twitter" />
                        <img src="footer-youtube.png" alt="youtube" />
                    </div>
                </div>
                <nav className={`${footer.whiteText} ${footer.flexStart}`}>
                    <div>
                        <h3 className={footer.headerSize}>Company</h3>
                        <ul className={footer.listStyle}>
                            <li>About us</li>
                            <li>Blog</li>
                            <li>Contact us</li>
                            <li>Pricing</li>
                            <li>Testimonials</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className={footer.headerSize}>Support</h3>
                        <ul className={footer.listStyle}>
                            <li>Help center</li>
                            <li>Terms of service</li>
                            <li>Legal</li>
                            <li>Privacy policy</li>
                            <li>Status</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className={footer.headerSize}>Stay up to date</h3>
                        <form className={utils.flexBetween}>
                            <label></label>
                            <div className={footer.flexCenter}>
                                <input
                                    className={footer.input}
                                    type="email"
                                    placeholder="Your email adress" 
                                    required
                                    />
                                <button className={footer.button} type="submit">
                                    <img src="footer-send.png" alt="send" />
                                </button>
                            </div>
                        </form>
                    </div>
                </nav>
            </div>
        </footer>
    )
}

export default Footer;