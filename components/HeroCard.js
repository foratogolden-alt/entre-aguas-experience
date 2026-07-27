/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   HERO CARD
========================================================== */

export default function HeroCard(card) {

    return `

        <article
            class="hero-card"
            data-id="${card.target}"
            data-screen="${card.screen || 'detail'}">

            <div class="hero-card-image">

                <img
                    src="${CONFIG.paths.properties}/${CONFIG.property}/${card.image}"
                    alt="${card.title}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='assets/images/ui/placeholder.svg'">

            </div>

            <div class="hero-card-body">

                <div class="hero-card-header">

                    <div class="hero-card-title">

                        ${card.icon ? `
                        <span class="hero-card-icon">

                            ${card.icon}

                        </span>
                        ` : ""}

                        <h2>

                            ${card.title}

                        </h2>

                    </div>

                    <span class="hero-card-arrow">

                        →

                    </span>

                </div>

                <p class="hero-card-description">

                    ${card.description}

                </p>

            </div>

        </article>

    `;

}