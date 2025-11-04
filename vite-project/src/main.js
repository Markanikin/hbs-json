import './style.css'
import menu from './menu.json';

const menuContainer = document.querySelector('.js-menu');
const source = document.querySelector('#menu-item-template').innerHTML;
const template = Handlebars.compile(source);
const markup = menu.map(template).join('');
menuContainer.innerHTML = markup;



const spine = document.querySelector('body');
const toggleThemeBtn = document.querySelector('#theme-switch-toggle');
const Theme = {
    LIGHT: 'light-theme',
    DARK: 'dark-theme',
};
toggleThemeBtn.addEventListener('change', onToggleTheme);
function onToggleTheme(event) {
    if (event.target.checked) {
        spine.classList.add(Theme.LIGHT);
        spine.classList.remove(Theme.DARK);
        localStorage.setItem('theme', Theme.LIGHT);

    } else {
        spine.classList.add(Theme.DARK);
        spine.classList.remove(Theme.LIGHT);
        localStorage.setItem('theme', Theme.DARK);

    }
}