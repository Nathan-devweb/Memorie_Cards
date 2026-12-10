const imgList = ["img/img (1).jpg","img/img (2).jpg","img/img (3).jpg","img/img (4).jpg","img/img (5).jpg","img/img (6).jpg","img/img (7).jpg","img/img (8).jpg"]
const cardsContainer = document.querySelector(".cards-container")

//CREATION DES IMG
function creatListImgRandom(list){
    const listO = [...list,...list]
    for (let i = listO.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[listO[i], listO[j]] = [listO[j], listO[i]]
    }
    return listO
}

const usingList = creatListImgRandom(imgList)

//Ajout des différentes img au DOM
function addCards(usingList){
    for (let i = 0; i < usingList.length; i++) {
        const img = document.createElement("img")
        img.src = usingList[i] 
        const div = document.createElement("div")
        div.classList.add("card")
        div.appendChild(img)
        cardsContainer.appendChild(div)
    }
}

addCards(usingList)
//Ajout des évennement
const cards = document.querySelectorAll(".card")

const imgs = document.querySelectorAll("img")

//Lorsqu'on clique sur une carte
cards.forEach(card => card.addEventListener("click", handleShow))
cards.forEach(card => card.addEventListener("click", time))


//Affichage de la carte sélectionner
function handleShow(e){
    e.target.parentElement.classList.add("show")
    let elementShowed = document.querySelectorAll(".show")
    verificationAnswers(elementShowed)
}

function verificationAnswers(elmentChoiced){
    if (elmentChoiced.length === 2) {
        setTimeout(() => {
            cards.forEach(card => card.removeEventListener("click", handleShow))
            if (elmentChoiced[0].firstElementChild.src === elmentChoiced[1].firstElementChild.src) {
                greatAnswer(elmentChoiced)
                removeShow()
                return
            } 
            badAnswer(elmentChoiced)
            removeShow()
        }, 600)
    }
}

function greatAnswer(elements){
    elements.forEach(element => element.removeEventListener("click", handleShow))
    elements.forEach(element => element.classList.add("good"))
    document.querySelector("body").style = "background: lime;"
    setTimeout(() => {
        document.querySelector("body").style = "background: rgb(78, 121, 220);"
    }, 300);
}

function badAnswer(elements){
    document.querySelector("body").style = "background: rgba(241, 25, 14, 0.833);"
    elements.forEach(element => element.classList.add("error"))
    setTimeout(() => {
        elements.forEach(element => element.classList.remove("error"))
        document.querySelector("body").style = "background: rgb(78, 121, 220);"
    }, 300);
}

function removeShow(){
    cards.forEach(card => card.classList.remove("show"))
    cards.forEach(card => card.addEventListener("click", handleShow))
}

//gestion du temps
const formatNumber = (n) => String(n).padStart(2, '0')

let min1  = 0
let min2  = 0
let min3  = 0
let s1 = 0
let s2 = 0
let s3 = 0

const spanSecond1 =document.querySelector(".second1")
const spanSecond2 =document.querySelector(".second2")
const spanSecond3 =document.querySelector(".second3")
const spanMinute1 = document.querySelector(".min1")
const spanMinute2 = document.querySelector(".min2")
const spanMinute3 = document.querySelector(".min3")

function time(){
    min1  = 0
    s1 = 0
    const setIntervalID = setInterval(() => {
        s1 += 1
        if(s1 === 60){s1 = 0 ;min1 += 1}

        spanSecond1.textContent = formatNumber(s1)
        spanMinute1.textContent = formatNumber(min1)

        cards.forEach(card => card.removeEventListener("click", time))
        endTime(setIntervalID)
    }, 1000);
}

function endTime(setIntervalID){
    if(document.querySelectorAll(".good").length === 16){
        clearInterval(setIntervalID)
        bestTime(min1,s1)
    }
}

function bestTime(minute, second){
    const seconds = (minute * 60) + second
    const bestSevonds = (min2 * 60) + s2
    min2 = min1
    s2 = s1
    if (seconds > bestSevonds) {
        min3 = min1
        s3 = s1
    }
    min1 = 0
    s1 =  0

    spanSecond1.textContent = formatNumber(s1)
    spanSecond2.textContent = formatNumber(s2)
    spanSecond3.textContent = formatNumber(s3)
    spanMinute1.textContent = formatNumber(min1)
    spanMinute2.textContent = formatNumber(min2)
    spanMinute3.textContent = formatNumber(min3)
    setTimeout(()=>{
        document.querySelector(".succeed").remove()
        addCards(usingList)
    }, 2000)
    cardsContainer.innerHTML = ""
    addSucceedDiv()
}

function addSucceedDiv(){
    const div = document.createElement("div")
    div.classList.add("succeed")
    div.textContent = "Great you won !"
    document.querySelector("body").append(div)
}