let btn = document.querySelector("#btn");
let btnTwo = document.querySelector("#btnTwo");
let ul = document.querySelector("#list");
let ismlar = ["Asad","Mehriddin","Ibrohim","Muhammad", "Asror","Saodatjon"]
let index = 0


btn.addEventListener("click", () => {
  if(index < ismlar.length) {
    let li = document.createElement("li")

    li.textContent = ismlar[index]

    ul.appendChild(li)
    index++
    
  if(index === ismlar.length) {
    index = 0
  }
  }
})


btnTwo.addEventListener("click", function() {
  ul.innerHTML = ""
})

 ul.addEventListener("click", (e) => {
   e.target.remove()
})