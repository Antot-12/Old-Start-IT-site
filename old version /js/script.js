;(function($) {

    $('#close').bind('click', function(e) {

                // Prevents the default action to be triggered. 
                e.preventDefault();

                // Triggering bPopup when click event is fired
                var bPopup = $('#popup').bPopup();
                bPopup.close();

            });
    
    $('#call-back').bind('click', function(e) {

                // Prevents the default action to be triggered. 
                e.preventDefault();

                // Triggering bPopup when click event is fired
                $('#popup-callback').bPopup();

            });
    $('#close2').bind('click', function(e) {

                // Prevents the default action to be triggered. 
                e.preventDefault();

                // Triggering bPopup when click event is fired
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
    }, 500);
    return false;
});

$('#n2').click(function () {
    $('body,html').animate({
        scrollTop: $('#propose').offset().top
    }, 500);
    return false;
});

$('#n3').click(function () {
    $('body,html').animate({
        scrollTop: $('.for-kid').offset().top
    }, 500);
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
    }, 500);
    return false;
});



$('#back-top').click(function () {
    $('body,html').animate({
        scrollTop: 0
    }, 500);
    return false;
});
    })})