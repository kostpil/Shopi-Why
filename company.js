let currentLang = getLangFromURL();
if (!window.location.search.includes("lang")) {
    setLang("gr"); 
}

window.onload = function() {
    applyTranslations();
    updateLinks();
};

function setLang(lang) {
    currentLang = lang;
    const params = new URLSearchParams(window.location.search);
    params.set("lang", lang);
    window.history.replaceState({}, "", "?" + params.toString());
    applyTranslations();
    updateLinks();
}

function applyTranslations() {
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        el.innerText = translations[currentLang][key];
    });
    document.querySelectorAll("[data-key-placeholder]").forEach(el => {
        const key = el.getAttribute("data-key-placeholder");
        el.placeholder = translations[currentLang][key];
    });
}

function updateLinks() {
    document.querySelectorAll("a").forEach(link => {
        let url = new URL(link.href);
        url.searchParams.set("lang", currentLang);
        link.href = url.toString();
    });
}

