/* ==========================================================
   ENTRE ÁGUAS EXPERIENCE
   STATE MANAGER
========================================================== */

const STATE = {

    // --------------------------------------------------
    // Dados da hospedagem carregada
    // --------------------------------------------------

    property: null,

    // --------------------------------------------------
    // Tela atual
    // --------------------------------------------------

    currentScreen: "splash",

    // --------------------------------------------------
    // Item atualmente aberto
    // (Piscina, Gourmet, Restaurante etc.)
    // --------------------------------------------------

    selectedItem: null,

    // --------------------------------------------------
    // Bottom Sheet
    // --------------------------------------------------

    detailOpened: false,

    // --------------------------------------------------
    // Configurações do usuário
    // --------------------------------------------------

    language: CONFIG.language,

    theme: CONFIG.theme

};

/* ==========================================================
   MÉTODOS
========================================================== */

export function getState() {

    return STATE;

}

export function setProperty(property) {

    STATE.property = property;

}

export function getProperty() {

    return STATE.property;

}

export function setScreen(screen) {

    STATE.currentScreen = screen;

}

export function getScreen() {

    return STATE.currentScreen;

}

export function setSelectedItem(item) {

    STATE.selectedItem = item;

}

export function getSelectedItem() {

    return STATE.selectedItem;

}

export function openDetail(item) {

    STATE.selectedItem = item;

    STATE.detailOpened = true;

}

export function closeDetail() {

    STATE.selectedItem = null;

    STATE.detailOpened = false;

}

export function isDetailOpen() {

    return STATE.detailOpened;

}