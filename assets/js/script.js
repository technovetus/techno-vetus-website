// hamburger  menu
$(document).ready(function(){
    $('.hamburger').click(function(){
        // Toggle the active class on hamburger
        $(this).toggleClass('active');
        
        // Toggle the class 'menu-open' on header only when the hamburger is clicked
        if ($('.header').hasClass('menu-open')) {
            // If already open, close it
            $('.header').removeClass('menu-open');
            $('body').removeClass('overflow');
        } else {
            // If closed, open the menu
            $('.header').addClass('menu-open');
            $('body').addClass('overflow');
        }
    });
});

// slick slider
$('.testimonial_slider').on('init reInit afterChange', function (event, slick, currentSlide, nextSlide) {
    var i = (currentSlide ? currentSlide : 0); // Current slide index
    var totalSlides = slick.slideCount - 1; // Total number of slides

    // Disable Prev button on first slide
    if (i === 0) {
        $('.slick-prev').addClass('disabled');
    } else {
        $('.slick-prev').removeClass('disabled');
    }

    // Disable Next button on the last slide
    if (i === totalSlides) {
        $('.slick-next').addClass('disabled');
    } else {
        $('.slick-next').removeClass('disabled');
    }
});

$(document).ready(function(){
    $('.testimonial_slider').slick({
        centerMode: true,
        slidesToShow: 1,
        arrows: true, 
        dots: false,
        infinite: false,
        speed: 800,
        adaptiveHeight: true,
        prevArrow: $('.slick-prev'), // Use custom previous button
        nextArrow: $('.slick-next'), // Use custom next button
        responsive: [
            {
                breakpoint: 768, // For smaller screens
                settings: {
                    centerMode: true,
                    slidesToShow: 1
                }
            }
        ]
    });
})

$(document).ready(function(){
    $('.teams_slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 2000,
        arrows: true, 
        dots: false,
        infinite: true,
        speed: 800,
        adaptiveHeight: true,
        prevArrow: $('.slick-prev'), // Use custom previous button
        nextArrow: $('.slick-next'), // Use custom next button
        responsive: [
            {
                breakpoint: 1024, // For screen widths below 1024px
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 768, // For screen widths below 768px
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 480, // For screen widths below 480px
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
})

$(document).ready(function(){
    $('.logos_slider').slick({
        slidesToShow: 5, // Number of logos to show at once
        slidesToScroll: 1, // Scroll one logo at a time
        autoplay: true, // Enable automatic scrolling
        autoplaySpeed: 2000, // Delay between scrolls
        centerMode: true, // Center mode for making the middle slide stand out
        centerPadding: '0', // No padding around center logo
        arrows: false, // Disable navigation arrows
        dots: false, // Disable dots navigation
        infinite: true, // Loop the logos
        speed: 500, // Transition speed
        pauseonhover: true,
        responsive: [
            {
                breakpoint: 1024, // For screen widths below 1024px
                settings: {
                    slidesToShow: 5
                }
            },
            {
                breakpoint: 768, // For screen widths below 768px
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 480, // For screen widths below 480px
                settings: {
                    centerMode: false,
                    slidesToShow: 2
                }
            }
        ]
    });
});

  