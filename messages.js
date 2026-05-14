const messages = [

    "You made my world feel softer 🌙",

    "Some people accidentally become home.",

    "I still smile at random memories of us ✨",

    "You mattered more than I knew how to explain.",

    "Thank you for existing in my universe 💖",

    "Some souls leave stardust everywhere they go."

];


const messageText =
document.getElementById("messageText");


function nextMessage(){

    const randomMessage =

    messages[
        Math.floor(
            Math.random() * messages.length
        )
    ];

    messageText.style.opacity = "0";

    setTimeout(()=>{

        messageText.innerHTML =
        randomMessage;

        messageText.style.opacity = "1";

    },300);

}