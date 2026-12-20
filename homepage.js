let index = 0;
let slideshowInterval;
let currentLang = getLangFromURL();




if (!window.location.search.includes("lang")) {
    setLang("gr");

}

window.onload = function() {
    applyTranslations();
    updateLinks();
     loadshow(); 

};




function setLang(lang) {
    currentLang = lang;
    const params = new URLSearchParams(window.location.search);
    params.set("lang", lang);
    window.history.replaceState({}, "", "?" + params.toString());
    applyTranslations();
    updateLinks();
    clearInterval(slideshowInterval);
    loadshow();

}



function applyTranslations() {

    document.querySelectorAll("[data-key]").forEach(el => {

        const key = el.getAttribute("data-key");

        if (translations[currentLang][key]) {

            el.innerText = translations[currentLang][key];

        }

    });

}





function loadshow() {

    fetch(`http://127.0.0.1:5000/popular?lang=${currentLang}`)

    .then(r => r.json())

    .then(data => {

        if (!data || data.length === 0) return;



        let container = document.getElementById("slideshow");



        function show() {

            container.innerHTML = "";

            let item = data[index];

            let card = document.createElement("div");

            card.className = "cardpop";

           

            
            card.innerHTML = `

                <h3>${item.name}</h3>

                <img src="${item.image}">

                <p>${item.description}</p>

                <p>${translations[currentLang]["Price"]}: <span>${item.price}</span> &euro;</p>

               

                <button class="like-btn" onclick="likeItem('${item._id}', this)">

                    <span class="why-text">${translations[currentLang]["Why"]}</span>

                    <span class="likes-count">${item.likes}</span>

                </button>`;

           

            container.appendChild(card);

            index = (index + 1) % data.length;

        }



        show();

        clearInterval(slideshowInterval);

        slideshowInterval = setInterval(show, 4000);

    })

    .catch(err => console.error("Σφάλμα σύνδεσης με το API:", err));

}




function likeItem(id, el) {

    fetch("http://127.0.0.1:5000/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id })

    })

    .then(response => {

        if (response.ok) {
            let likesContainer = el.previousElementSibling;
            let likesEl = likesContainer.querySelector(".likes-count");
            likesEl.innerText = parseInt(likesEl.innerText) + 1;

        }

    })

    .catch(err => console.error("Σφάλμα:", err));

}



function updateLinks() {
    document.querySelectorAll("a").forEach(link => {
        let url = new URL(link.href);
        url.searchParams.set("lang", currentLang);
        link.href = url.toString();

    });

}