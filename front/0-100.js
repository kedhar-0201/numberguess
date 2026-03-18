
//---0-100---//
const result = document.getElementById("result");
const min = 1;
const max = 100;
let attempts = 0;
const answer = Math.floor(Math.random() * (max - min + 1)) + min;
let run = true
function checkNumber() {
    if(!run){
        result.textContent="Game Over!!";
        return ;
    }
        let val = Number(document.getElementById("num").value);

        if (isNaN(val)) {
            window.alert("Please enter a valid number!");
        }
        else if (val < min || val > max) {
            window.alert("Please enter a number between 1 and 100");
        }
        else {
            attempts++;

            if (val < answer) {
                result.textContent = "Too Low";
            }
            else if (val > answer) {
                result.textContent = "Too High";
            }
            else {
                result.textContent = `You Found, No.of attempts = ${attempts}`;
                run = false;
            }
        }    
}


//---0-500---//
const result2 = document.getElementById("result2");
const min1 = 1;
const max1 = 500;
let attempts1 = 0;
const answer1 = Math.floor(Math.random()*(max1-min1+1))+min1;
let run1 = true;

function verify(){
    if(!run1){
        result2.textContent="Game Over!!";
        return ;
    }
    let val = Number(document.getElementById("num2").value);

    if (isNaN(val)) {
        window.alert("Please enter a valid number!");
    }
    else if (val < min1 || val > max1) {
        window.alert("Please enter a number between 1 and 500");
    }
    else {
        attempts1++;

        if (val < answer) {
            result2.textContent = "Too Low";
        }
        else if (val > answer) {
            result2.textContent = "Too High";
        }
        else {
            result2.textContent = `You Found, No.of attempts = ${attempts1}`;
            run1 = false;
        }
    } 
}

//---0-1000---//
const result3 = document.getElementById("result3");
const min2 = 1;
const max2 = 1000;
let attempts2 = 0;
const answer2 = Math.floor(Math.random()*(max2-min2+1))+min2;
let run2 = true;

function calculate(){
    if(!run2){
        result3.textContent="Game Over!!";
        return ;
    }
        let val = Number(document.getElementById("num3").value);

        if (isNaN(val)) {
            window.alert("Please enter a valid number!");
        }
        else if (val < min2 || val > max2) {
            window.alert("Please enter a number between 1 and 1000");
        }
        else {
            attempts2++;

            if (val < answer) {
                result3.textContent = "Too Low";
            }
            else if (val > answer) {
                result3.textContent = "Too High";
            }
            else {
                result3.textContent = `You Found, No.of attempts = ${attempts2}`;
                run2 = false;
            }
        } 
}
