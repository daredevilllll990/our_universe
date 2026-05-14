const button =
document.getElementById("openBtn");


// BUTTON CLICK

button.addEventListener("click", ()=>{

    createHearts();

    const container =
    document.querySelector(".container");

    // fade away

    container.style.transition = "1s";

    container.style.opacity = "0";

    // redirect

    setTimeout(()=>{

        location.href = "universe.html";

    },1500);

});




// HEARTS

function createHearts(){

    for(let i=0;i<20;i++){

        const heart =
        document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "💖";

        heart.style.left =
        Math.random()*window.innerWidth + "px";

        heart.style.top =
        Math.random()*window.innerHeight + "px";

        heart.style.fontSize =
        Math.random()*20 + 15 + "px";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },4000);

    }

}