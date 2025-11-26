// import React from "react";

import forWhom from '../assets/css/ForWhom.module.scss'
import utils from '../assets/css/utils.module.scss'

function ForWhom() {
    return (
        <section className={forWhom.container}>
            <section className={utils.mb30}>
                <h2 className={`textHeading ${utils.mt30}`}
                >
                    Our Clients
                </h2>
                <p className={`${utils.textGrey} ${utils.mb30}`}
                >
                    We have been working with some Fortune 500+ clients
                </p>
                <div className={utils.flexBetween}>
                    <img src="forWhom-MugenMotorsports.png" alt="Mugen Motorsports" />
                    <img src="forWhom-Mouth.png" alt="Mouth" />
                    <img src="forWhom-OC.png" alt="OC" />
                    <img src="forWhom-Ipsum.png" alt="Ipsum" />
                    <img src="forWhom-CompetitorIQ.png" alt="CompetitorIQ" />
                    <img src="forWhom-Abstract.png" alt="Abstract" />
                    <img src="forWhom-OC2.png" alt="OC2" />
                </div>
            </section>
            <section>
                <div>
                    <h2 className={`textHeading ${forWhom.widthHeader}`}
                    >
                        Manage your entire community in a single system
                    </h2>
                    <h3 className={utils.textGrey}
                    >
                        Who is Nextcent suitable for?
                    </h3>
                </div>
                
                <div className={utils.flexBetween}>
                    <article className={forWhom.card}>
                        <img src="forWhom-MembershipOrganisations.png" alt="Membership Organisations" />
                        <h4 className={forWhom.cardHeading}
                        >
                            Membership Organisations
                        </h4>
                        <p className={`${utils.textGrey} ${utils[`textGrey--14`]}`}
                        >
                            Our membership management software provides full automation of membership renewals and payments
                        </p>
                    </article>
                    <article className={forWhom.card}>
                        <img src="forWhom-NationalAssociations.png" alt="National Associations" />
                        <h4 className={forWhom.cardHeading}
                        >
                            National Associations
                        </h4>
                        <p className={`${utils.textGrey} ${utils[`textGrey--14`]}`}
                        >
                            Our membership management software provides full automation of membership renewals and payments
                        </p>
                    </article>
                    <article className={forWhom.card}>
                        <img src="forWhom-ClubsAndGroups.png" alt="Clubs And Groups" />
                        <h4 className={forWhom.cardHeading}
                        >
                            Clubs And Groups
                        </h4>
                        <p className={`${utils.textGrey} ${utils[`textGrey--14`]}`}
                        >
                            Our membership management software provides full automation of membership renewals and payments
                        </p>
                    </article>
                </div>
            </section>
        </section>
    )
}

export default ForWhom;