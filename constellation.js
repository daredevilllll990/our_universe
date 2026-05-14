const starsContainer =
document.getElementById(
    "stars-container"
);


// generate stars

for(let i=0;i<700;i++){

    const star =
    document.createElement("div");

    star.classList.add("star");

    const size =
    Math.random()*3 + 1;

    star.style.width =
    size + "px";

    star.style.height =
    size + "px";

    star.style.top =
    Math.random()*100 + "%";

    star.style.left =
    Math.random()*100 + "%";

    star.style.animationDuration =
    Math.random()*4 + 2 + "s";

    star.style.opacity =
    Math.random();

    starsContainer.appendChild(star);

}