let currentLang = getLangFromURL();
if (!window.location.search.includes("lang")) {
    setLang("gr");
    currentLang = "gr";
    window.location.search = "?lang=gr";
}


window.onload = function() {
    applyTranslations();
    searchItems();
    updateLinks();
};


function setLang(lang) {
    currentLang = lang;
    const params = new URLSearchParams(window.location.search);
    params.set("lang", lang);
    window.history.replaceState({}, "", "?" + params.toString());
    applyTranslations();
    searchItems();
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


function search5Items(){
let q=document.getElementById("searchInput").value;
let loader=document.getElementById("loader");
loader.style.display="block";

fetch(`http://127.0.0.1:5000/search?name=${q}&lang=${currentLang}`)
    .then(r=>r.json())
    .then(res=>res.slice(0,5))
    .then(data=>{
        loader.style.display="none";
        displayItems(data);
    });
}


function searchItems(){
    let q = document.getElementById("searchInput").value; 
    let loader = document.getElementById("loader");
    loader.style.display = "block";

    fetch(`http://127.0.0.1:5000/search?name=${q}&lang=${currentLang}`)
        .then(r => r.json())
        .then(data => {
            loader.style.display = "none";
            displayItems(data);
        })
        .catch(err => {
            console.error("Error fetching items:", err);
            loader.style.display = "none";
        });
}


function displayItems(data){
    let c = document.getElementById("itemsContainer");
    c.innerHTML = "";
    data.forEach(item => {
        let d = document.createElement("div");
        d.className = "card";
        d.innerHTML = `
            <h3>${item.name}</h3>
            <img src="${item.image}" onclick="likeItem('${item._id}', this.parentElement.querySelector('.like-btn'))" style="cursor:pointer;">
            <p>${item.description}</p>
            <p>${translations[currentLang]["Price"]}: ${item.price} &euro;</p>
            
            <button class="like-btn" onclick="likeItem('${item._id}', this)">
                <span class="why-text">${translations[currentLang]["Why"]}</span> 
                <span class="likes-count">${item.likes}</span>
            </button>`;
        c.appendChild(d);
    });
}
function likeItem(id, el){
    fetch("http://127.0.0.1:5000/like", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({id: id})
    })
    .then(response => {
        if(response.ok) {
            let likesEl = el.querySelector(".likes-count");
            likesEl.innerText = parseInt(likesEl.innerText) + 1;
        }
    });
}


function updateLinks() {
    document.querySelectorAll("a").forEach(link => {
        let url = new URL(link.href);
        url.searchParams.set("lang", currentLang);
        link.href = url.toString();
    });
}

