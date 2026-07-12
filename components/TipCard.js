/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   TIP CARD
========================================================== */

export default function TipCard(data) {

    return `

        <section class="tip-card">

            <div class="tip-header">

                <span class="tip-icon">

                    💡

                </span>

                <div>

                    <h3>

                        ${data.hostTip.title}

                    </h3>

                    <small>

                        Dica exclusiva do anfitrião

                    </small>

                </div>

            </div>

            <p class="tip-text">

                ${data.hostTip.text}

            </p>

        </section>

    `;

}