/*!
* Start Bootstrap - Grayscale v7.0.6 (https://startbootstrap.com/theme/grayscale)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-grayscale/blob/master/LICENSE)
*/
//
// Scripts
// 

const btnEnviar = document.getElementById('submitButton');

btnEnviar.addEventListener('click', function(){
    const mensaje = document.getElementById('msj').value;
    alert("Se te redirigira a mi WhatsApp para que puedas enviarme tu mensaje")
    if (mensaje !== ""){
        window.open(`https://wa.me/5493471336124?text=${mensaje}`, "_blank");
    }else{
        window.open("https://wa.me/5493471336124?text=Hola, me gustaria contactarme contigo.", "_blank");
    }
})



const carousel = document.getElementById('imageCarousel');
const titleEl = document.getElementById('carouselTitle');
const textEl = document.getElementById('carouselText');
const linkEl = document.getElementById('carrouselLink');

carousel.addEventListener('slid.bs.carousel', function (event) {
    // obtener el slide activo
    const activeItem = event.relatedTarget;
    // actualizar título y texto
    titleEl.textContent = activeItem.getAttribute('data-title');
    textEl.textContent = activeItem.getAttribute('data-text');
    linkEl.href = activeItem.getAttribute('data-link');
});






window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});