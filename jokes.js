const popup =
document.getElementById("popup");

const popupText =
document.getElementById("popupText");


const jokes = [

    "still blaming you for that one conversation 😭",

    "we laughed way too hard at absolutely nothing",

    "that should NOT have become an inside joke 💀",

    "still one of my favorite dumb memories",

    "you were genuinely impossible sometimes 🌙"

];


function showJoke(){

    popup.classList.remove("hidden");

    const randomJoke =
    jokes[
        Math.floor(
            Math.random() * jokes.length
        )
    ];

    popupText.innerHTML =
    randomJoke;

}


function closePopup(){

    popup.classList.add("hidden");

}