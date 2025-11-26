import React from "react";

import caring from '../assets/css/Caring.module.scss'
import utils from '../assets/css/utils.module.scss'

function Caring() {
    return (
        <section  className={caring.container}>
            <section className={caring.headerWidth}>
                <h2 className={`textHeading ${utils.m0}`}>Caring is the new marketing</h2>
                <p className={utils.textGrey}
                >
                    The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​

                </p>
            </section>
            <section className={utils.flexBetween}>
                <article className={caring.card}>
                    <img src="caring-oneRen.png" alt="oneRen" className={caring.image}/>
                    <div className={caring.overlay}>
                        <h3 className={caring.title}>Creating Streamlined Safeguarding Processes with OneRen</h3>
                        <button className={caring.button}>Readmore ➝</button>
                    </div>
                </article>
                <article className={caring.card}>
                    <img src="caring-safeguarding.png" alt="safeguarding" className={caring.image}/>
                    <div className={caring.overlay}>
                        <h3 className={caring.title}>What are your safeguarding responsibilities and how can you manage them?</h3>
                        <button className={caring.button}>Readmore ➝</button>
                    </div>
                </article>
                <article className={caring.card}>
                    <img src="caring-revamping.png" alt="revamping" className={caring.image}/>
                    <div className={caring.overlay}>
                        <h3 className={caring.title}>Revamping the Membership Model with Triathlon Australia</h3>
                        <button className={caring.button}>Readmore ➝</button>
                    </div>
                </article>
            </section>
        </section>
    )
}

export default Caring;