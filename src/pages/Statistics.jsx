import React from "react";

import statistics from '../assets/css/Statistics.module.scss'
import utils from '../assets/css/utils.module.scss'

function Statistics() {
    return (
        <section className={utils.bgColor}>
            <div className={`${statistics.container} ${utils.flexBetween}`}>
                <div className={statistics.text}>
                    <h2 className={`textHeading ${utils.m0}`}
                    >
                        Helping a local {""} <br />
                        <span className={statistics.highlight}>business reinvent itself</span>
                    </h2>
                    <p className={utils.m0}
                    >
                        We reached here with our hard work and dedication
                    </p>
                </div>

                <div className={`${utils.flexBetween} ${statistics.card}`}>
                    <div className={statistics.infoCard}>
                        <div className={utils.flexStart}>
                            <img src="statistics-members.png" alt="Members" />
                            <div className={statistics.text}>
                                <p className={`${statistics.numbers} ${utils.m0}`}
                                >
                                    2,245,341
                                </p>
                                <p className={`${utils.textGrey} ${utils.m0}`}
                                >
                                    Members
                                </p>
                            </div>
                        </div>

                        <div className={utils.flexStart}>
                            <img src="statistics-bookings.png" alt="Event Bookings" />
                            <div className={statistics.text}>
                                <p className={`${statistics.numbers} ${utils.m0}`}
                                >
                                    828,867
                                </p>
                                <p className={`${utils.textGrey} ${utils.m0}`}
                                >
                                    Event Bookings
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={statistics.infoCard}>
                        <div className={utils.flexStart}>
                            <img src="statistics-clubs.png" alt="Clubs" />
                            <div className={statistics.text}>
                                <p className={`${statistics.numbers} ${utils.m0}`}
                                >
                                    46,328
                                </p>
                                <p className={`${utils.textGrey} ${utils.m0}`}
                                >
                                    Clubs
                                </p>
                            </div>
                        </div>

                        <div className={utils.flexStart}>
                            <img src="statistics-payments.png" alt="Payments" />
                            <div className={statistics.text}>
                                <p className={`${statistics.numbers} ${utils.m0}`}
                                >
                                    1,926,436
                                </p>
                                <p className={`${utils.textGrey} ${utils.m0}`}
                                >
                                    Payments
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Statistics;