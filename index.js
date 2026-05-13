const active = document.getElementById ("box")

active. textContent= "Hello Azamat"

active. innerHTML = "<h1>Hi Aisuluu<h1>"

active.style.color= "red"

active.style.width= "200px"
active.style.height= "150px"
active.style.border= "2px solid blue"

console.log (active);

const button = document. getElementById ("btn")

function show () {
    // alert("Hi")
    active. innerHTML = "<h1>Hi Azamat<h1>"
   active.style.border= "4px solid red"
   active.style.borderRadius = "20px"
}

button.onclick = show
