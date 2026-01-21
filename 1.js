const tab1 = ['a', 'b', 'c','d', 'e', 'f', 'g', 'h'];


const asideE = document.querySelector('aside');
const olE = document.querySelector('ol')

    tab1.forEach(i =>{
        const liE = document.createElement('li')
        liE.textContent = i
        olE.appendChild(liE)
    })


const genE = document.getElementById('generate')
const mainE = document.querySelector('main')

genE.addEventListener('click', () => {
    
    tab1.forEach(i => {
        const divE = document.createElement('div');
        divE.classList.add('task')

        const pE = document.createElement('p')
        pE.textContent = i

        divE.appendChild(pE)
        mainE.appendChild(divE)
    })

})


const randE = document.getElementById('random')

randE.addEventListener('click', () => {

    const randIndex = Math.floor(Math.random() * tab1.length)
    const randText = tab1[randIndex]

    const divE = document.createElement('div')
    divE.classList.add('task')

    const pE = document.createElement('p')
    pE.textContent = randText

    divE.appendChild(pE)
    mainE.appendChild(divE)
})


const inputE = document.getElementById('task')
const formE = document.querySelector('form')

formE.addEventListener('submit', e => {
    e.preventDefault()
    let taskV = inputE.value

    if(taskV.length > 2){
        const divE = document.createElement('div')
        divE.classList.add('task')

        const pE = document.createElement('p')
        pE.textContent = taskV

        divE.appendChild(pE)
        mainE.appendChild(divE)
    }else{
        alert('za krotkie')
    }


})