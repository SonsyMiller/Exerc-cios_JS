const btt = document.getElementById("btt")
const body = document.body

document.addEventListener('DOMContentLoaded', () =>{
    const temaSalvo = localStorage.getItem('theme')
    if( temaSalvo === 'dark'){
        body.classList.add('dark')
    }
})

btt.addEventListener('click', () => {
    body.classList.toggle('dark')

    if( body.classList.contains('dark')){
        localStorage.setItem('theme', 'dark')
    }
    else{
        localStorage.setItem('theme', 'light')
    }
})
