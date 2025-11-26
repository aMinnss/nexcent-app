import React from "react";

import explanation from '../assets/css/Explanation.module.scss'
import utils from '../assets/css/utils.module.scss'

function Explanation() {
    return (
        <section className={`${explanation.container} ${utils.flexStart}`}>
            <div>
                <img src="explanation-pana.png" alt="pana" />
            </div>
            <div className={explanation.textAlign}>
                <h2 className={`textHeading ${utils.m0}`}
                >
                    How to design your site footer like we did
                </h2>
                <p className={`${utils.textGrey} ${utils[`textGrey--14`]}`}
                >
                    Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
                </p>
                <button className={'btn'}
                >
                    Learn More
                </button>
            </div>
        </section>
    )
}

export default Explanation;