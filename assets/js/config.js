/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   CONFIGURAÇÕES GLOBAIS
========================================================== */

const CONFIG = {

    // ------------------------------------------------------
    // Aplicação
    // ------------------------------------------------------

    appName: "Entre Águas Experience",

    version: "2.0.0",

    environment: "development", // development | production

    // ------------------------------------------------------
    // Hospedagem carregada
    // ------------------------------------------------------

    property: "chacara-entre-aguas",

    // Futuramente:
    //
    // mansao-entre-aguas
    // refugio-entre-aguas
    //

    // ------------------------------------------------------
    // Idioma
    // ------------------------------------------------------

    language: "pt-BR",

    // ------------------------------------------------------
    // Tema
    // ------------------------------------------------------

    theme: "light",

    // ------------------------------------------------------
    // Recursos
    // ------------------------------------------------------

    enableAnimations: true,

    enableOffline: true,

    enableLazyLoad: true,

    enableDebug: true,

    // ------------------------------------------------------
    // Caminhos
    // ------------------------------------------------------

    paths: {

        properties: "properties",

        images: "images",

        assets: "assets"

    }

};

// Evita alterações acidentais
Object.freeze(CONFIG);