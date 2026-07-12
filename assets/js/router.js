/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   ROUTER
========================================================== */

import { setScreen } from "./state.js";

const screens = {};

/* ==========================================================
   REGISTRO DAS TELAS
========================================================== */

function register(name, component) {

    screens[name] = component;

}

/* ==========================================================
   RENDERIZA UMA TELA
========================================================== */

function render(name, data = {}) {

    const app = document.getElementById("app");

    if (!screens[name]) {

        console.error(`Tela "${name}" não encontrada.`);

        return;

    }

    app.innerHTML = screens[name](data);

}

/* ==========================================================
   NAVEGAÇÃO
========================================================== */

function navigate(name, data = {}) {

    setScreen(name);

    render(name, data);

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* ==========================================================
   TELA INICIAL
========================================================== */

function start(initialScreen, data) {

    navigate(initialScreen, data);

}

/* ==========================================================
   EXPORTAÇÃO
========================================================== */

export default {

    register,

    navigate,

    start

};