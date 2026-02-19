const menu = document.querySelector('#menu-icon')
const navList = document.querySelector('.navlist')

menu.onclick = () => {
    menu.classList.toggle('bx-x')
    navList.classList.toggle('open')
}

const sr = ScrollReveal({
    distance: '65px',
    duration:2000,
    delay: 450,
    reset:true
})

sr.reveal('.hero-text', {delay:200, origin: 'top'})
sr.reveal('.hero-img', {delay:300, origin: 'top'})
sr.reveal('.icons', {delay:300, origin: 'left'})
sr.reveal('.scroll-down', {delay:200, origin: 'right'})
sr.reveal('.navlist', {delay:200, origin: 'right'})