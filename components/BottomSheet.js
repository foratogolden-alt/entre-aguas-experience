/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   BOTTOM SHEET
========================================================== */

import {
    getProperty,
    openDetail,
    closeDetail
} from "../assets/js/state.js";

class BottomSheet {

    constructor() {

        this.container = document.getElementById("detail-view");

    }

    /* ======================================================
       LOCALIZA UM ITEM EM QUALQUER SEÇÃO DO JSON
    ====================================================== */

    findItem(id) {

        const property = getProperty();

        if (!property) return null;

        const collections = [

            property.accommodation || [],

            property.region || [],

            property.connectivity || [],

            property.pointsOfLight || [],

            property.contact || []

        ];

        for (const collection of collections) {

            const item = collection.find(element => element.id === id);

            if (item) return item;

        }

        return null;

    }

    /* ======================================================
       ABRIR
    ====================================================== */

    open(id) {

        const item = this.findItem(id);

        if (!item) {

            console.error(`Item "${id}" não encontrado.`);

            return;

        }

        openDetail(item);

        this.container.innerHTML = this.template(item);

        this.container.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    /* ======================================================
       FECHAR
    ====================================================== */

    close() {

        closeDetail();

        this.container.classList.remove("active");

        document.body.style.overflow = "";

        setTimeout(() => {

            this.container.innerHTML = "";

        },300);

    }

    /* ======================================================
       TEMPLATE
    ====================================================== */

    template(item){

        return `

<div class="sheet-overlay"></div>

<section class="bottom-sheet">

    <div class="sheet-handle"></div>

    <img

        class="sheet-image"

        src="${CONFIG.paths.properties}/${CONFIG.property}/${item.image}"

        alt="${item.title}"

        loading="lazy">

    <div class="sheet-content">

        ${item.badge ? `

            <span class="sheet-badge">

                ${item.badge}

            </span>

        ` : ""}

        <h2>

            ${item.icon ? item.icon + " " : ""}${item.title}

        </h2>

        ${item.subtitle ? `

            <h3 class="sheet-subtitle">

                ${item.subtitle}

            </h3>

        ` : ""}

        <p class="sheet-description">

            ${item.description}

        </p>

        ${item.highlights ? `

            <div class="sheet-section">

                <h3>Destaques</h3>

                <ul class="sheet-list">

                    ${item.highlights.map(feature=>`

                        <li>

                            ✔ ${feature}

                        </li>

                    `).join("")}

                </ul>

            </div>

        ` : ""}

        ${item.hostTip ? `

            <div class="sheet-tip">

                <strong>

                    💡 Dica do Anfitrião

                </strong>

                <p>

                    ${item.hostTip}

                </p>

            </div>

        ` : ""}

        <button

            class="sheet-close">

            Fechar

        </button>

    </div>

</section>

`;

    }

}

export default new BottomSheet();