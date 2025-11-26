// import React from "react";
import main from '../assets/css/Main.module.scss'
import utils from '../assets/css/utils.module.scss'

function Main() {
    return(
        <main className={utils.bgColor}>
            <div className={`${main.container} ${utils.flexBetween}`}>
                <div>
                    <h1 className={main.text}>
                        Lessons and insights {""}
                        <span className={main.highlight}>from 8 years</span>
                    </h1>
                    <p className={utils.textGrey}
                    >
                        Where to grow your business as a photographer: site or social media?
                    </p>
                    <button className={'btn'}
                    >
                        Register
                    </button>
                </div>
                <div>
                    <img src="main-illustration.png" alt="illustration" />
                </div>
            </div>
        </main>
    )
}

export default Main;