// import React from "react";

import demo from '../assets/css/Demo.module.scss'
import utils from '../assets/css/utils.module.scss'

function Demo() {
    return (
        <section className={utils.bgColor}>
            <div className={demo.container}>
                <h2 className={demo.text}>Pellentesque suscipit fringilla libero eu.</h2>
                <button className={'btn'}
                >
                    Get a Demo ➝
                </button>
            </div>
        </section>
    )
}

export default Demo;