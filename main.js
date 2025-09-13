const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const ul0 = document.querySelector('.uln');
const MyName = document.querySelector('.MyName');
const Home1 = document.querySelector('.Home1');
const aboutme1 = document.querySelector('.aboutme1');
const Setting1 = document.querySelector('.Setting1');
const body = document.querySelector('body');
const AboutMeLink = document.querySelector('.AboutMeLink');
let content1 = document.querySelector('.content');
let content2 = document.querySelector('.content2');
let nav1 = document.querySelector('.nav1');
let Dark = document.querySelector('.Dark');

nav1.style.left = '-200px';
Dark.addEventListener('click', () => {
    body.classList.toggle('bodyWhite')
    if (body.classList.contains('bodyWhite')) {
        Dark.innerHTML = 'Light Mode';
    } else {
        Dark.innerHTML = 'Dark Mode';

    }

})
Setting1.addEventListener('click', () => {

    if (nav1.style.left = '-200px') {


        nav1.style.left = '0px';

    } else {



        nav1.style.left = '-200px';

    }


})
document.body.addEventListener('click', function (event) {
    // Check if the clicked element is 'setting1' or a descendant of 'setting1'
    if (event.target.id === 'Setting1' || event.target.closest('.Setting1')) {
        return; // Stop the function from running if the click is on 'setting1'
    }

    // Hide the nav1 element
    nav1.style.left = '-200px';
});
menu.style.border = 'none'
menu.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
        menu.style.background = 'orange'
        menu.style.borderRadius = '0px'




    } else {
        nav.style.display = 'flex'
        menu.style.background = 'rgba(255, 255, 255, 0.763)'
        menu.style.borderRadius = '50%'


    }
})
ul0.onclick = () => {
    nav.style.display = 'none';
    menu.style.background = 'none'
}
// scroll animation of (0)

let clickcontact = document.querySelector('.clickOFContact')
content1.style.top = '-50px';
clickcontact.style.left = '-100px';
window.onscroll = () => {
    let value = scrollY;

    if (value <= 199) {
        content1.style.top = '-50px';
        clickcontact.style.left = '00px';


    } else {
        content1.style.top = '47px';
        clickcontact.style.left = '-100px';


    }
}
content1.style.top = '-50px';
if (content1.style.top == '-50px') {
    clickcontact.style.left = '00px';

} else {
    clickcontact.style.left = '-100px';

}