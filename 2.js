tab1 = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]

const asideE = document.querySelector('aside')
const olE = document.querySelector('ol')


tab1.forEach(i => {
    const liE = document.createElement('li')
    liE.textContent = i
    olE.appendChild(liE)
})

const mainE = document.querySelector('main')
const generateE = document.getElementById('generate')


generateE.addEventListener('click', () => {

    tab1.forEach(i => {
        const img = document.createElement('img')

        img.src = i
        img.classList.add('image')
        img.alt = 'obrazek'
        img.title = i

        mainE.appendChild(img)
    })
})


const randomE = document.getElementById('random')

randomE.addEventListener('click', () => {
    randIndex = Math.floor(Math.random() * tab1.length)
    randImg = tab1[randIndex]

    const img = document.createElement('img')

    img.src = randImg
    img.classList.add('img')

    mainE.appendChild(img)
})

const formE = document.querySelector('form')
const inputE = document.getElementById('img')

formE.addEventListener('submit', e => {
    e.preventDefault()

    inputV = inputE.value

    if(inputV.length > 2){
        const img = document.createElement('img')
        img.src = inputV
        img.classList.add('image')
        mainE.appendChild(img)
    }else{
        alert('za krotki')
    }

})