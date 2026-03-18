
function generaterandom(){
    let pass ="";
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`~!@#$%^&*()_";
    for(let i=0;i<8;i++){
        pass +=char[Math.floor(Math.random()*char.length)];
    }
    return pass;
}


let passInput = document.getElementById("pass");


let popup = document.createElement("div");
popup.id = "password-popup";
document.body.appendChild(popup);


function maybeShowPopup() {
    if (passInput.value.trim() !== "") return; 

    let generated = generaterandom(); 
    popup.textContent = "Click to Autofill: " + generated;

    let rect = passInput.getBoundingClientRect();
    popup.style.left = rect.left + window.scrollX + "px";
    popup.style.top = rect.top + window.scrollY - 45 + "px";
    popup.style.display = "block";

    popup.onclick = () => {
        passInput.value = generated;  
        popup.style.display = "none"; 
    };
}
passInput.addEventListener("mouseenter", maybeShowPopup);
passInput.addEventListener("focus", maybeShowPopup);
passInput.addEventListener("mouseleave", () => {
    if (passInput.value.trim() === "") popup.style.display = "none";
});

passInput.addEventListener("input", () => {
    if (passInput.value.trim() === "") {
        popup.style.display = "none";
    } else {
        
        popup.style.display = "none";
    }
});
