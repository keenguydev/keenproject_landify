$(function(){

    $('.header-btn').on('click', function(){
        $('.menu__list').addClass('menu__list--active')
    });
    $('.close-btn').on('click', function(){
        $('.menu__list').removeClass('menu__list--active')
    });

});