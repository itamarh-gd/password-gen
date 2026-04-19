const letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l",
"m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const symbols = ["~","`","!","@","#","$","%","^","&","*","(", ")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]


let password1El = document.getElementById("password1")
let password2El = document.getElementById("password2")

let errorEl = document.getElementById("error")

function randomPassword() {
    let passwordLength = parseInt(document.getElementById("user-input").value)
    let isNumbers = document.getElementById("number-input").checked
    let isSymbols = document.getElementById("symbol-input").checked
    let password = ""

    let characters = letters

    if (isNumbers) characters = characters.concat(numbers)
    if (isSymbols) characters = characters.concat(symbols)

    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        password += characters[randomIndex]
    }

    return password
}

function generateNew() {
    if (document.getElementById("user-input").value > 0 && document.getElementById("user-input").value <= 15) {
        errorEl.textContent = ""
        password1El.textContent = randomPassword()
        password2El.textContent = randomPassword()
    }
    else 
    {
        errorEl.textContent = "Enter a length up to 15 characters."
    }
}

function copyPassword(passwordId, msgid) {
    let text = document.getElementById(passwordId).innerText
    if (text === "") return;
     
    navigator.clipboard.writeText(text)

    let message = document.getElementById(msgid)
    message.style.opacity = 1

    setTimeout (function() {
        message.style.opacity = 0
    } ,
    1500)
}

