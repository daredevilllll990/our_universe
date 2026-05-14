const compliments = [

    "Your smile genuinely softens difficult days 🌙",

    "You make chaos feel calm somehow ✨",

    "You deserve more softness than the world gives sometimes.",

    "Your presence became comfort to me 💖",

    "You made ordinary moments unforgettable 🌷",

    "Some people just glow differently."

];


const complimentText =
document.getElementById("complimentText");


function newCompliment(){

    const randomCompliment =

    compliments[
        Math.floor(
            Math.random() * compliments.length
        )
    ];

    complimentText.style.opacity = "0";

    setTimeout(()=>{

        complimentText.innerHTML =
        randomCompliment;

        complimentText.style.opacity = "1";

    },300);

}