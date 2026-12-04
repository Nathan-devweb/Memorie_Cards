const imgList = ["img/img (1).jpg","img/img (2).jpg","img/img (3).jpg","img/img (4).jpg","img/img (5).jpg","img/img (6).jpg","img/img (7).jpg","img/img (8).jpg"]

//CREATION DES IMG
function creatListImgRandom(list){
    const listO = [...list,...list]
    for (let i = listO.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[listO[i], listO[j]] = [listO[j], listO[i]]
    }
    return listO
}

const list = creatListImgRandom(imgList)
console.log(list)

// const list = creatListImgRandom()
function creatCards(list){
    //Création des cartes
    for (let i = 0; i < list.length; i++) {
        //Création des div et des img
        const div = document.createElement("div")
        div.classList.add("card")
        div.classList.add("hide")
        const img = document.createElement("img")
        //Ajout des valeurs
        img.src = list[i]
        div.appendChild(img)
        groupCard.appendChild(div)
        //Ajout dans le HTML
    }
}

// LECTURE DES EVENEMENTS
const groupCard = document.querySelector(".cards")
const cards = document.querySelectorAll(".card")
const imgs = document.querySelectorAll("img")



function clickShow(e){
    e.target.parentElement.classList.toggle("show")
    console.log(e.target)
}






function main(){
    creatCards(list)
    imgs.forEach(img => img.addEventListener("click", clickShow))
    console.log(imgs)
    console.log(document.querySelector("img"))
}

main()

