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

    <section class="hero-list">

        ${property.concierge
            .map(card => HeroCard(card))
            .join("")}

    </section>

</main>

`;

}