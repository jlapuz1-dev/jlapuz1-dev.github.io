
var dice = 20
var customOverride = false

var display = document.getElementById("display")
var result = document.getElementById("result")

var rollButton = document.getElementById("roll-button")

var customOptions = document.getElementById("Custom-Options")
var rollOptions = document.getElementById("roll-options")


var coinButton = document.getElementById("coin")
var d20Button = document.getElementById("d20")
var d6Button = document.getElementById("d6")
var customDice = document.getElementById("Override-Roll")



var customToggle = document.getElementById("custom-toggle")

var selectedDice = d20Button

display.addEventListener("click", () => displayRolls())


rollButton.addEventListener("click", () => Roll())

coinButton.addEventListener("click", () => updateSelection(coinButton,2))
d20Button.addEventListener("click", () => updateSelection(d20Button,20))
d6Button.addEventListener("click", () => updateSelection(d6Button,6))


customOptions.setAttribute("class", "is-hidden")


customToggle.addEventListener("change", () => displayCustom())



function updateSelection(newDice,sideNumber)
{
    selectedDice = newDice
    getDice(sideNumber)
}

function getDice(sideNumber)
{
    console.log(sideNumber)
    dice = sideNumber
    display.firstChild.firstChild.setAttribute("src",selectedDice.firstChild.getAttribute("src"))
}
function overrideDice()
{
    dice = customDice.value 
}

function Roll()
{
    if (customToggle.checked) {
        overrideDice()
    }
    var result = Math.floor(Math.random()*dice)+1
    console.log(result)
    displayResult(result)


    return Math.floor(Math.random * dice) + 1
}

function displayResult(newResult)
{
    result.innerHTML = `Result: ${newResult}`
}

function displayRolls()
{
    rollOptions.classList.toggle("roll-hidden")
    customOptions.setAttribute("class", "is-hidden")
}

function displayCustom() 
{
    if(!customToggle.checked)
    {
        customOptions.setAttribute("class","is-hidden")
        coinButton.removeAttribute("class")
        d20Button.removeAttribute("class")
        d6Button.removeAttribute("class")

    }
    else
    {
        customOptions.removeAttribute("class")
        coinButton.setAttribute("class", "is-hidden")
        d20Button.setAttribute("class", "is-hidden")
        d6Button.setAttribute("class", "is-hidden")

    }
    display.firstChild.firstChild.setAttribute("src", "./assets/dice-spin.gif")

}                                              