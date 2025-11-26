// import React from "react";

import pixelgrade from '../assets/css/Pixelgrade.module.scss'
import utils from '../assets/css/utils.module.scss'

function Pixelgrade() {
    return (
        <section className={`${pixelgrade.container} ${utils.flexStart}`}>
            <div>
                <img src="pixelgrade-rafiki.png" alt="rafiki" />
            </div>
            <div className={pixelgrade.textAlign}>
                <h2 className={`textHeading ${utils.m0}`}
                >
                    The unseen of spending three years at Pixelgrade
                </h2>
                <p className={`${utils.textGrey} ${utils[`textGrey--14`]}`}
                >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
                </p>
                <button className={'btn'}
                >
                    Learn More
                </button>
            </div>
        </section>
    )
}

export default Pixelgrade;