/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   CONCIERGE
========================================================== */

import HeroCard from "../components/HeroCard.js";
import TipCard from "../components/TipCard.js";

export default function Concierge(property) {

    return `

<main class="concierge">

    <header class="concierge-header">

        <div class="welcome">

            <span class="welcome-small">

                👋 Bem-vindo

            </span>

            <h1>

                ${property.name}

            </h1>

            <p>

                ${property.welcome.subtitle}

            </p>

        </div>

    </header>

    ${TipCard(property)}

    <div class="house-info">

        <span>🕒 Check-in: <strong>${property.houseRules.checkin}</strong></span>

        <span>🕒 Check-out: <strong>${property.houseRules.checkout}</strong></span>

        ${property.houseRules.pets ? `<span>🐾 <strong>Pet friendly</strong></span>` : ""}

    </div>

    <section class="hero-list">

        ${property.concierge
            .map(card => HeroCard(card))
            .join("")}

    </section>

</main>

`;

}