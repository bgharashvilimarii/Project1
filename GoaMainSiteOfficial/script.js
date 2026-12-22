const container = document.getElementById("sparkles")
const colors = ["#008F39", "#39FF14", "#00C853", "#90EE90", "#FFFFFF"]

for (let i = 0; i < 100; i++) {
    const sparkle = document.createElement("div")
    sparkle.classList.add("sparkle")

    sparkle.style.left = Math.random() * 100 + "%"
    sparkle.style.top = Math.random() * 100 + "%"
                                                                //  5
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    sparkle.style.backgroundColor = randomColor
    sparkle.style.boxShadow = "0 0 10px " + randomColor
    sparkle.style.animationDelay = Math.random() * 2 + "s"

    container.appendChild(sparkle)
}
function addTilt(element, baseRotate) {
    element.addEventListener("mousemove", (e) => {
        const rect = element.getBoundingClientRect() //ბრაუზერი
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        element.style.transform =
            "perspective(800px) rotate(" + baseRotate + "deg) rotateX(" + (-y * 30) + "deg) rotateY(" + (x * 30) + "deg)";
    });

    // mouse leaves the card -> go back to normal
    element.addEventListener("mouseleave", function () {
        element.style.transform = "";
    });
}


addTilt(document.querySelector(".inner"), -5);
addTilt(document.querySelector(".inner2"), 5);



function countUp(id, target, simbol) {
    const element = document.getElementById(id)
    const step = target / 60
    let current = 0

    const timer = setInterval(function () {
        current = current + step

        if (current >= target) {
            current = target
            clearInterval(timer)
        }

        element.textContent = Math.round(current) + simbol
    }, 30)  //1.8
}


document.getElementById("count1").textContent = "0+"
document.getElementById("count2").textContent = "0+"
document.getElementById("count3").textContent = "0+"
document.getElementById("count4").textContent = "0%"

const ratesBox = document.querySelector(".rates")
let countersStarted = false 

function checkCounters() {
    if (countersStarted) {
        return
    }

    const top = ratesBox.getBoundingClientRect().top //mandzili

    if (top < window.innerHeight - 100) {
        countersStarted = true
        countUp("count1", 30, "+")
        countUp("count2", 2500, "+")
        countUp("count3", 100, "+")
        countUp("count4", 90, "%")
    }
}


const elements = [
    ".rates",
    ".divs",
    ".whygoamain > div",
    ".divimgg",
    ".mentorstext",
    ".mentorsdiv > div",
    ".imgsection h1",
    ".imgsection > p",
    ".rewdiv > .what",
    ".rewcards > .card1",
    ".gridtext",  
    ".cursesgrid > div",//yvela elementi rac .cursesgrid s shignitaa
    ".mainh1",
    ".contactus > div",
    ".footer-container > div"
]

const revealList = []

for (const selector of elements) {
    const found = document.querySelectorAll(selector)

    for (const el of found) {
        el.classList.add("reveal")
        revealList.push({ element: el, started: false })
    }
}

function checkReveal() {
    let delayNumber = 0 // so elements that appear together come one after another

    for (let j = 0; j < revealList.length; j++) {
        const item = revealList[j];

        if (item.started) {
            continue
        }

        const top = item.element.getBoundingClientRect().top;


        if (top < window.innerHeight - 60) {
            item.started = true
            showItem(item.element, delayNumber * 120)
            delayNumber++
        }
    }
}

function showItem(element, delay) {
    setTimeout(function () {
        element.classList.add("show")
    }, delay)

    setTimeout(function () {
        element.classList.remove("reveal")
        element.classList.remove("show")
    }, delay + 1300)
}


const nav = document.querySelector(".logoNav")
const navLinks = document.querySelectorAll("nav a")

// create the green progress line at the top
const progressBar = document.createElement("div")
progressBar.className = "scroll-progress"
document.body.appendChild(progressBar)

function updateNavbar() {
    const scrollY = window.scrollY

    // navbar gets smaller after a little scroll
    if (scrollY > 40) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight  //max
    if (maxScroll > 0) {
        progressBar.style.transform = "scaleX(" + scrollY / maxScroll + ")"
    }                                            //0,1
}
//nav baris gaaktiureba
function updateActiveLink() {
    const middle = window.innerHeight * 0.5

    for (let n = 0; n < navLinks.length; n++) {
        const id = navLinks[n].getAttribute("href")
        const section = document.querySelector(id)

        if (!section) {
            continue
        }

        const rect = section.getBoundingClientRect()

        // is this section in the middle of the screen?
        if (rect.top <= middle && rect.bottom > middle) {
            navLinks[n].classList.add("active")
        } else {
            navLinks[n].classList.remove("active")
        }
    }
}

function onScroll() {
    updateNavbar()
    updateActiveLink()
    checkReveal()
    checkCounters()
}


let waiting = false

function smartScroll() {
    if (waiting) {
        return
    }
    waiting = true

    requestAnimationFrame(function () {  //darefreshebamde
        onScroll()
        waiting = false
    })
}

window.addEventListener("scroll", smartScroll)
window.addEventListener("resize", smartScroll)

onScroll()


function showHeaderItem(element, index) {
    if (!element) { //elementis arseboba
        return
    }

    element.classList.add("headerReveal")

    setTimeout(function () {
        element.classList.add("headerShow")
    }, 300 + index * 250)
}

window.addEventListener("DOMContentLoaded",  () => { //ar elodeba

    const headerElements = [
        document.querySelector(".text"),
        document.querySelector(".mainbuttons")
    ]

    const smallItems = document.querySelectorAll(".text2 .t1");
    for (let h = 0; h < smallItems.length; h++) {
        headerElements.push(smallItems[h]);
    }

    for (let m = 0; m < headerElements.length; m++) {
        showHeaderItem(headerElements[m], m)
    }
})


const preloader = document.getElementById("preloader")
const progress = document.getElementById("progress")
const percentage = document.getElementById("percentage")

let countt = 0
let pageLoaded = false

window.addEventListener("load", () => {
    pageLoaded = true
})

const loading = setInterval(() => {

    if (countt < 90) {
        countt = countt + Math.floor(Math.random() * 4) + 1

        if (countt > 90) {
            countt = 90
        }
    }

    if (pageLoaded) {
        countt = 100
    }

    progress.style.width = countt + "%"
    percentage.textContent = countt + "%"

    if (countt >= 100) {
        clearInterval(loading)

        setTimeout(function () {
            preloader.classList.add("hide")
        }, 700)
    }

}, 60)




const burger = document.getElementById("burger")
const navv = document.getElementById("nav")
const overlay = document.getElementById("overlay") //foni

function toggleMenu() {
	burger.classList.toggle("open") //tu klasi ak moxseni tuarada daamate gaxsna/daxurva
	navv.classList.toggle("open")
	overlay.classList.toggle("show")
	document.body.classList.toggle("menu-open")
}

function closeMenu() {
	burger.classList.remove("open") 
	navv.classList.remove("open")
	overlay.classList.remove("show")
	document.body.classList.remove("menu-open")
}

burger.addEventListener("click", toggleMenu)
overlay.addEventListener("click", closeMenu)

document.querySelectorAll("nav a").forEach((link) => {
	link.addEventListener("click", closeMenu) //menus daxurva
})






const form = document.getElementById("myForm")
const result = document.getElementById("result")

form.addEventListener("submit",(e) => {
    e.preventDefault()

    const firstName = document.getElementById("firstName").value
    const lastName = document.getElementById("lastName").value
    const contact = document.getElementById("contact").value
    const question = document.getElementById("question").value

    if (firstName === "" || lastName === "") {
        result.textContent = "გთხოვთ, შეიყვანოთ სახელი და გვარი"
        return
    }

    const Email = contact.includes("@")
    const Phone = contact.length >= 9

    if (!Email && !Phone) {
        result.textContent = "გთხოვთ, სწორად შეიყვანოთ ემაილი ან მობილური ნომერი"
        return
    }

    if (question === "") {
        result.textContent = "გთხოვთ, დაწეროთ თქვენი კითხვა"
        return
    }

    result.textContent = "მადლობა! თქვენი შეტყობინება მიღებულია."
    form.reset();
    console.log(e)
})