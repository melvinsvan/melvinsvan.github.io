
function toggleMenu(){

    document.querySelector("nav").classList.toggle("hidden");

}

document.querySelectorAll(".slide-container").forEach((container) => {
    const slideContent = container.querySelector(".slide-content");
    const nextBtn = container.querySelector(".swiper-button-next");
    const prevBtn = container.querySelector(".swiper-button-prev");
    const pagination = container.querySelector(".swiper-pagination");

     new Swiper(slideContent, {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: false,
        grabCursor: true,
        pagination: {
            el: pagination,
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: nextBtn,
            prevEl: prevBtn,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            520: {
                slidesPerView: 2,
            },
            950: {
                slidesPerView: 3,
            },
            1250:{
                slidesPerView: 4,
            },
            1600:{
                slidesPerView: 5,
            },
            
        },
    });
});


















