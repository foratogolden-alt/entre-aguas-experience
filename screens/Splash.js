/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   SPLASH
========================================================== */

export default function Splash(property) {

    return `

<section class="splash">

    <div class="splash-background">

        <img
            src="${CONFIG.paths.properties}/${CONFIG.property}/${property.images.splash}"
            alt="${property.name}"
            loading="eager">

    </div>

    <div class="splash-overlay"></div>

    <div class="splash-content">

        <img
            class="splash-logo"
            src="${CONFIG.paths.properties}/${CONFIG.property}/${property.images.logo}"
            alt="${property.name}">

        <span class="splash-brand">

            ${property.brand}

        </span>

        <h1>

            ${property.welcome.title}

        </h1>

        <p class="splash-subtitle">

            ${property.welcome.subtitle}

        </p>

        <div class="pet-friendly">

            🐾 ${property.welcome.petFriendly}

        </div>

        <button
            id="startExperience"
            class="start-button">

            ${property.welcome.button}

        </button>

    </div>

</section>

`;

}