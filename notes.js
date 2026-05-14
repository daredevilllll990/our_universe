const popup =
document.getElementById("popup");

const popupText =
document.getElementById("popupText");


function openNote(message){

    popup.classList.remove("hidden");

    popupText.innerHTML = message;

}


function closePopup(){

    popup.classList.add("hidden");

}