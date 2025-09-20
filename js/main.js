$(function () {
    $(window).scroll(function () {
      if ($(document).scrollTop() > 60) {
        $('.main-nav').addClass('sticky');
      } else {
        $('.main-nav').removeClass('sticky');
      }
    });
})