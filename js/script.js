// Das Farbthema bleibt beim Wechsel zwischen den Seiten erhalten.
// querySelectorAll sammelt beide Schalter derselben Klasse, einen im Header und einen im mobilen Menü.
const themeButtons = document.querySelectorAll(".theme-toggle");
// localStorage merkt sich das Farbthema beim Seitenwechsel und beim Neuladen.
// darkMode ist ein Boolean: true, wenn "dark" gespeichert ist, sonst false.
let darkMode = localStorage.getItem("wristband-theme") === "dark";

// Diese Funktion überträgt den aktuellen Zustand auf das HTML und aktualisiert die Darstellung beider Schalter.
function applyTheme() {
    // Das entspricht data-theme im HTML und bestimmt, welche CSS-Farben gelten.
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";

    for (const button of themeButtons) {
        // HTML-Attribute enthalten Text. String wandelt true oder false für Screenreader in den passenden Attributwert um.
        button.setAttribute("aria-pressed", String(darkMode));
        // Der Ausdruck vor dem Fragezeichen ist die Bedingung. Bei true gilt der erste Pfad, sonst der Pfad nach dem Doppelpunkt.
        button.querySelector("img").src = darkMode ? "img/theme-button-light.png" : "img/theme-button-dark.png";
    }
}

// Beim Start die gespeicherte Einstellung sofort auf die Seite anwenden.
applyTheme();

for (const button of themeButtons) {
    // addEventListener registriert eine Funktion, die der Browser erst beim Klick ausführt.
    button.addEventListener("click", () => {
        // Das Ausrufezeichen kehrt den Zustand um. Aus false wird true und umgekehrt.
        darkMode = !darkMode;
        applyTheme();
        localStorage.setItem("wristband-theme", darkMode ? "dark" : "light");
    });
}

// Das Licht am Armband ist unabhängig vom Farbthema.
const lightButton = document.querySelector(".light-toggle");

// ?. überspringt den Aufruf auf Unterseiten. Dort gibt es keinen Schalter für das Armbandlicht.
lightButton?.addEventListener("click", () => {
    // closest findet den zugehörigen Abschnitt. toggle gibt zurück, ob das Licht jetzt an ist.
    const lit = lightButton.closest(".light-section").classList.toggle("is-lit");
    // Aus dem neuen Lichtzustand folgen die Meldung für Screenreader und das passende Schalterbild.
    lightButton.setAttribute("aria-pressed", String(lit));
    lightButton.querySelector("img").src = lit ? "img/wristband-switch-on.png" : "img/wristband-switch-off.png";
});

// Das mobile Menü ist ein HTML-Dialog.
const menu = document.getElementById("mobile-menu");
const menuButton = document.querySelector(".menu-open");

menuButton.addEventListener("click", () => {
    // showModal öffnet den Dialog über der Seite und beschränkt die Bedienung auf den Dialog.
    menu.showModal();
});

// Die Schließen-Schaltfläche ruft close auf. Mit Escape schließt der Browser den Dialog von selbst.
menu.querySelector(".menu-close").addEventListener("click", () => menu.close());

// preventDefault stoppt den normalen Formularversand. Hier wird keine Nachricht verschickt.
document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
});
