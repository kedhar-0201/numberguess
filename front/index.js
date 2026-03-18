const one = document.getElementById("option1");
const five = document.getElementById("option2");
const ten = document.getElementById("option3");

const result = document.getElementById("result");

function convert(){
    if(one.checked){
        window.open("0-100.html");
    }
    else if(five.checked){
        window.open("0-500.html");
    }
    else if(ten.checked){
        window.open("0-1000.html");
    }
    else{
        result.textContent = "Select any one";
    }
}