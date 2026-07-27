/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   CATEGORY LIST
========================================================== */

import HeroCard from "../components/HeroCard.js";

export default function CategoryList({ property, category }) {

    const items = property[category] || [];

    const card = property.concierge.find(item => item.target === category);

    const title = card ? card.title : property.name;

    return `

<main class="concierge">

    <header class="concierge-header">

        <button class="back-button">

            ← Voltar

        </button>

        <div class="welcome">

            <h1>

                ${title}

            </h1>

        </div>

    </header>

    <section class="hero-list">

        ${items
            .map(item => HeroCard({ ...item, target: item.id, screen: "detail" }))
            .join("")}

    </section>

</main>

`;

}
