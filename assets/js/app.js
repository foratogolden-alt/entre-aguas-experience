/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   APP
========================================================== */

import Router from "./router.js";

import {
    setProperty,
    getProperty
} from "./state.js";

import Splash from "../../screens/Splash.js";
import Concierge from "../../screens/Concierge.js";
import CategoryList from "../../screens/CategoryList.js";
import BottomSheet from "../../components/BottomSheet.js";

/* ==========================================================
   CARREGA A HOSPEDAGEM
========================================================== */

async function loadProperty() {

    try {

        const response = await fetch(
            `${CONFIG.paths.properties}/${CONFIG.property}/data.json`
        );

        const property = await response.json();

        setProperty(property);

    } catch (error) {

        console.error("Erro ao carregar data.json", error);

    }

}

/* ==========================================================
   REGISTRO DAS TELAS
========================================================== */

function registerScreens() {

    Router.register("splash", Splash);
    Router.register("concierge", Concierge);
    Router.register("category", CategoryList);

}

/* ==========================================================
   EVENTOS GLOBAIS
========================================================== */

function registerEvents() {

    document.addEventListener("click", (event) => {

        // Botão da Splash
        if (event.target.id === "startExperience") {

            Router.navigate(
                "concierge",
                getProperty()
            );

            return;

        }

        // Hero Card
        const heroCard = event.target.closest(".hero-card");

        if (heroCard) {

            if (heroCard.dataset.screen === "list") {

                Router.navigate("category", {
                    property: getProperty(),
                    category: heroCard.dataset.id
                });

            } else {

                BottomSheet.open(heroCard.dataset.id);

            }

            return;

        }

        // Botão Voltar (tela de categoria)
        const backButton = event.target.closest(".back-button");

        if (backButton) {

            Router.navigate("concierge", getProperty());

            return;

        }

        // Fechar pelo botão
        const closeButton = event.target.closest(".sheet-close");

        if (closeButton) {

            BottomSheet.close();

            return;

        }

        // Fechar clicando no fundo
        const overlay = event.target.closest(".sheet-overlay");

        if (overlay) {

            BottomSheet.close();

            return;

        }

    });

}

/* ==========================================================
   LOADER
========================================================== */

function hideLoader() {

    const loader = document.getElementById("loader");

    if (!loader) return;

    loader.classList.add("hide");

}

/* ==========================================================
   START
========================================================== */

async function start() {

    console.log(`${CONFIG.appName} v${CONFIG.version}`);

    await loadProperty();

    registerScreens();

    registerEvents();

    Router.start(
        "splash",
        getProperty()
    );

    hideLoader();

}

/* ==========================================================
   INIT
========================================================== */

start();