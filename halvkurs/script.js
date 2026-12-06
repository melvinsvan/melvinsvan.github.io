
function toggleMenu(){

    document.querySelector("nav").classList.toggle("hidden");

}

document.querySelectorAll('.carousel').forEach((carousel, index) => {
    carousel.style.setProperty('--anchor', `--carousel-${index}`);
});

















