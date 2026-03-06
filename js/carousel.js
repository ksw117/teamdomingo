/* portfolio wrap*/
$(document).ready(function () {

  var owl = $('.portfolio_wrap');

  owl.owlCarousel({margin: 0,
    loop: true,
    nav: false,
    dots: false,
    smartSpeed: 1000,
    dragEndSpeed: 1000,
    navText: ["<div class='nav-btn prev-slide'></div>", "<div class='nav-btn next-slide'></div>"],
    responsive: {
      0: { items: 1 },
      600: { items: 1 },
      1000: { items: 1 }
    }
  });

  $('.next').click(function () {
    owl.trigger('next.owl.carousel');
  });

  $('.prev').click(function () {
    owl.trigger('prev.owl.carousel');
  });
});

/* portfolio box wrap */
$(document).ready(function () {

  var owl = $('.portfolio_box_wrap');

  owl.owlCarousel({margin: 40,
    loop: true,
    nav: false,
    dots: false,
    smartSpeed: 1000,
    dragEndSpeed: 1000,
    autoplay: true,
    autoplayTimeout: 2000,
    navText: ["<div class='nav-btn prev-slide'></div>", "<div class='nav-btn next-slide'></div>"],
    responsive: {
      0: { items: 2 },
      600: { items: 2 },
      1000: { items: 4 }
    }
  });
});

/* partners */
$(document).ready(function () {

    var owl = $('.partners_box_wrap');

    owl.owlCarousel({
        margin: 40,
        loop: true,
        nav: false,
        dots: false,
        smartSpeed: 3000,
        dragEndSpeed: 3000,
        autoplay: true,          
        autoplayTimeout: 3000,      
        fluidSpeed: true,
        animateIn: 'linear',        // 가속도 제거
        animateOut: 'linear',       // 가속도 제거
        responsive: {
            0: { items: 3 },
            600: { items: 4 },
            1000: { items: 6.5 }
        }
    });
});

/* process */
$(document).ready(function() {
    // 1. 초기 상태 설정 (페이지 로드 시 첫 번째 박스 활성화)
    const firstBox = $('.process_box').eq(0);
    const firstImg = firstBox.data('bg');
    
    $('.process').css('background-image', 'url(' + firstImg + ')');
    firstBox.addClass('active').css('background-image', 'url(' + firstImg + ')');

    // 2. 모든 박스에 대한 호버 이벤트
    $('.process_box').on('mouseenter', function() {
        const bgImg = $(this).data('bg'); // 호버한 박스의 이미지 경로
        
        // 전체 섹션 배경 변경
        $('.process').css('background-image', 'url(' + bgImg + ')');
        
        // 모든 박스의 active 제거 및 배경 초기화
        $('.process_box').removeClass('active').css('background-image', 'none');
        
        // 현재 호버한 박스만 활성화 및 이미지 출력
        $(this).addClass('active').css('background-image', 'url(' + bgImg + ')');
    });
});

/* portfolio */
document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper('.optical', {
      loop: true,

      // ⭐ 핵심 설정
      slidesPerView: 3.7,    /* 한 화면에 4.5개 항목 표시 */
      spaceBetween: 12,      /* 항목 간 간격 10px */

      // 기타 설정
      mousewheel: false,
      keyboard: { enabled: true },

      // 자동 재생 목록이므로 페이지네이션과 네비게이션은 사용하지 않습니다.
      pagination: false,
      navigation: false,
  });
});

/* history */
$(document).ready(function() {
    $('.history_item').on('mouseenter', function() {
        // 호버 시 시각적 강조를 위해 다른 형제 요소들을 약간 흐리게 만들고 싶을 때 사용
        $(this).siblings().css('opacity', '0.5');
    });

    $('.history_item').on('mouseleave', function() {
        // 마우스가 떠나면 다시 원래대로 복구
        $('.history_item').css('opacity', '1');
    });
});

/* project */
$(document).ready(function() {
  // 기존 accordion 코드 유지
  $(".accordion").accordion({
    heightStyle: "content",
    collapsible: true,
    active: false
  });

  var state = true;

  $(".m_btn, .accordion_bg").stop().on("click", function() {
    if (state) {
      $(".accordion_wrap").stop().animate({ left: "0" });
      $(".accordion_bg").stop().css({ display: "block" });
      $(".wrap").stop().css({ height: "1000px", overflow: "hidden" });
    } else {
      $(".accordion_wrap").stop().animate({ left: "-250px" });
      $(".accordion_bg").stop().css({ display: "none" });
      $(".wrap").stop().css({ height: "auto", overflow: "auto" });
    }
    state = !state;
  });

  /* ✅ art_select & environment_select 각각 독립 제어 */
  $(".btn_more").on("click", function(e) {
    e.preventDefault();

    const $btn = $(this);
    const $text = $btn.find(".btn_text");
    const $icon = $btn.find(".btn_icon");

    const $section = $btn.closest("div");
    const $target = $section.find(".art_select, .environment_select");

    const isOpen = $target.hasClass("active");

    if (isOpen) {
      $target.removeClass("active").slideUp(600);
      $text.text("View More");
      $icon.removeClass("ri-arrow-up-s-line").addClass("ri-arrow-down-s-line");
      $btn.removeClass("active");
    } else {
      $target.addClass("active").slideDown(600);
      $text.text("Close");
      $icon.removeClass("ri-arrow-down-s-line").addClass("ri-arrow-down-s-line");
      $btn.addClass("active");
    }
  });

});

$(document).ready(function(){
  $('.project_item').each(function(){
    const $item = $(this);
    const video = $item.find('video').get(0); // 실제 DOM video element

    $item.hover(
      function(){ // mouseenter
        if(video){
          video.currentTime = 0; // 처음부터 재생
          video.play();
        }
      },
      function(){ // mouseleave
        if(video){
          video.pause();
          video.currentTime = 0; // 다시 처음으로 되감기
        }
      }
    );
  });
});

/* Timeline */
$(document).ready(function () {
  // 첫 번째 아이템 기본 활성
  $(".timeline_item:first").addClass("active");

  // hover 시 해당 아이템만 활성화
  $(".timeline_item").on("mouseenter", function () {
    $(".timeline_item").removeClass("active");
    $(this).addClass("active");
  });
});

/* for_your */
$(document).ready(function () {

    var owl = $('.for_your_item_wrap');

    owl.owlCarousel({
        margin: 0,
        loop: true,
        nav: false,
        dots: false,
        smartSpeed: 3000,
        dragEndSpeed: 3000,
        autoplay: true,          
        autoplayTimeout: 3000,      
        autoplayHoverPause: false,
        slideTransition: 'linear',
        autoWidth: true,
        responsive: {
            0: { items: 3 },
            600: { items: 4 },
            1000: { items: 7 }
        }
    });
});