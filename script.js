let index = document.getElementById("index");
let input = document.getElementById("input");
let btn = document.getElementById("btn");
let burnPage = document.getElementsByClassName("content")[0];
let error = document.getElementById("error-msg");
let inputVal = document.getElementById("inputVal");

function toggle() {
    if (input.value.trim() === "") {
        error.style.display = "block";
    } else {
        error.style.display = "none";
        inputVal.innerHTML = input.value;
        index.style.display = "none";
        burnPage.style.display = "block";

        setTimeout(() => {
            burnPage.style.display = "none";
            index.style.display = "flex";
            input.value = ""; 
        }, 7000);
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        if (input.value.trim() === "") {
            error.style.display = "block";
        } else {
            error.style.display = "none";
            inputVal.innerHTML = input.value;
            index.style.display = "none";
            burnPage.style.display = "block";
    
            setTimeout(() => {
                burnPage.style.display = "none";
                index.style.display = "flex";
                input.value = ""; 
            }, 7000);
        }
    }
});