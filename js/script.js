;(function($) {

    $('#close').bind('click', function(e) {
        e.preventDefault();
        var bPopup = $('#popup').bPopup();
        bPopup.close();
    });

    $('#call-back').bind('click', function(e) {
        e.preventDefault();
        $('#popup-callback').bPopup();
    });

    $('#close2').bind('click', function(e) {
        e.preventDefault();
        var bPopup = $('#popup-callback').bPopup();
        bPopup.close();
    });

})(jQuery);

$(document).ready(function(){
    $("#back-top").hide();

    $(function () {
        $(window).scroll(function () {
            if ($(this).scrollTop() > 100) {
                $('#back-top').fadeIn();
            } else {
                $('#back-top').fadeOut();
            }
        });

        $('#n1').click(function () {
            $('body,html').animate({
                scrollTop: $('.about').offset().top
            }, 800);
            return false;
        });

        $('#n2').click(function () {
            $('body,html').animate({
                scrollTop: $('#propose').offset().top
            }, 800);
            return false;
        });

        $('#n3').click(function () {
            $('body,html').animate({
                scrollTop: $('.for-kid').offset().top
            }, 800);
            return false;
        });

        $('#n4').click(function () {
            $('body,html').animate({
                scrollTop: $('#footer').offset().top
            }, 1000);
            return false;
        });

        $('#n5').click(function () {
            $('body,html').animate({
                scrollTop: $('#footer').offset().top
            }, 800);
            return false;
        });

        $('#back-top').click(function () {
            $('body,html').animate({
                scrollTop: 0
            }, 800);
            return false;
        });
    });

    // Parallax effect for intro section
    $(window).scroll(function(){
        var scrolled = $(window).scrollTop();
        $('#intro-container img').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    });

    // Fade in elements on scroll
    function fadeInOnScroll() {
        $('.about, .for-kid, #propose, #footer').each(function(){
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if(elementBottom > viewportTop && elementTop < viewportBottom){
                $(this).css('opacity', '1').css('transform', 'translateY(0)');
            }
        });
    }

    // Initialize fade elements
    $('.about, .for-kid, #propose, #footer').css({
        'opacity': '0',
        'transform': 'translateY(30px)',
        'transition': 'all 0.6s ease'
    });

    $(window).on('scroll', fadeInOnScroll);
    fadeInOnScroll();

    // Smooth header shadow on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('#header').css('box-shadow', '0 4px 15px rgba(0,0,0,0.15)');
        } else {
            $('#header').css('box-shadow', '0 2px 10px rgba(0,0,0,0.1)');
        }
    });

    // Image lazy loading fallback
    $('img[loading="lazy"]').each(function() {
        $(this).on('load', function() {
            $(this).css('opacity', '1');
        }).css('opacity', '0').css('transition', 'opacity 0.3s ease');
    });

});
