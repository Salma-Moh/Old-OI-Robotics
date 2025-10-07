var project = setInterval(projectDone, 32)
var clients = setInterval(happyClients, 10)
let count1 = 1;
let count2 = 1;

function happyClients() {
    count1++
    document.querySelector("#number1").innerHTML = `${count1}+`
    if (count1 == 150) {
        clearInterval(clients)
    }
}
function projectDone() {
    count2++
    document.querySelector("#number2").innerHTML = `${count2}+`
    if (count2 == 50) {
        clearInterval(project)
    }
}