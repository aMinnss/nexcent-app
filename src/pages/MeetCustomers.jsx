import React from "react";

import meetCustomers from '../assets/css/MeetCustomers.module.scss'
import utils from '../assets/css/utils.module.scss'

function MeetCustomers() {
    return (
        <section className={utils.bgColor}>
            <div className={`${meetCustomers.container} ${utils.flexStart}`}>
                <div>
                    <img src="meetCustomers-tesla.png" alt="tesla" />
                </div>
                <div className={meetCustomers.textAlign}>
                    <p className={`${utils.textGrey} ${utils[`textGrey--500`]}`}
                    >
                        Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.
                    </p>
                    <div>
                        <p className={meetCustomers.highlight}
                        >
                            Tim Smith
                        </p>
                        <p className={utils.textGrey}
                        >
                            British Dragon Boat Racing Association
                        </p>
                    </div>
                    <div className={`${utils.flexBetween} ${meetCustomers.imgGap}`}>
                        <img src="meetCustomers-MugenMotorsports.png" alt="" />
                        <img src="meetCustomers-Mouth.png" alt="" />
                        <img src="meetCustomers-OC.png" alt="" />
                        <img src="meetCustomers-Ipsum.png" alt="" />
                        <img src="meetCustomers-CompetitorIQ.png" alt="" />
                        <img src="meetCustomers-Abstract.png" alt="" />
                        <button className={meetCustomers.button}
                        >
                            Meet all customers ➝
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default MeetCustomers;