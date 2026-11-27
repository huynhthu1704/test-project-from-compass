// Entry point. Pure functions live in src/ so they can be unit-tested.
import { greeting } from './src/core.js';
document.querySelector('#app').insertAdjacentHTML('beforeend', `<p>${greeting()}</p>`);
