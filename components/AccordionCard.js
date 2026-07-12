export default function AccordionCard(item){

    return `

        <article class="accordion-card">

            <img
                class="accordion-image"
                src="properties/${CONFIG.property}/${item.image}"
                alt="${item.title}">

            <div class="accordion-content">

                <span class="accordion-badge">

                    ${item.badge}

                </span>

                <h2>

                    ${item.icon} ${item.title}

                </h2>

                <p class="accordion-subtitle">

                    ${item.subtitle}

                </p>

                <div class="accordion-body">

                    <p>

                        ${item.description}

                    </p>

                    <ul>

                        ${item.highlights.map(text=>`

                            <li>✔ ${text}</li>

                        `).join("")}

                    </ul>

                    <div class="host-tip">

                        💡 ${item.hostTip}

                    </div>

                </div>

            </div>

        </article>

    `;

}