// start basic 
// // //////load
document.getElementsByTagName('body')[0].classList.add('loaderlodging__body');
window.onload = function() {
    document.getElementsByClassName('loaderlodging')[0].classList.add('remove');
    document.getElementsByClassName('loaderlodging__body')[0].classList.add('afterloading');
}
let header = document.querySelector("header .head");
let end = document.querySelector(".end")

window.onscroll = function () {
    if (scrollY >= 300) {
        header.classList.add("header-fixed");
        end.classList.add("d-block");
    } else {
        header.classList.remove("header-fixed");
        end.classList.remove("d-block");
    }
};
end.onclick = function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
    });
};
// window.onscroll = function () {
//   if (scrollY >= 650) {
//     header.classList.add("header-fixed");
//   } else {

//     header.classList.remove("header-fixed");
//   }
// };
let bars = document.querySelector(".bars")
let phone = document.querySelector(".phone")
let phone_slide = document.querySelector(".phone-slide")
let closes = document.querySelector(".closes")

bars.onclick = () => {
    phone.classList.add("flex")
    setTimeout(() => {
        phone_slide.classList.add("left-0")
    }, 100);
}
closes.onclick = () => {
    setTimeout(() => {
        phone.classList.remove("flex")
    }, 1000);
    phone_slide.classList.remove("left-0")
}







// /////////////////////////////////////
// // plugins
// $(".fade1")
//   .slick({
//     infinite: true,
//     autoplay: true,
//     speed: 500,
//     fade: true,
//     cssEase: "linear",
//     rtl: true,
//   })
//   .slickAnimation();
// // start swip photo 

// $('.slider-for').slick({
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: false,
//   fade: true,
//   autoplay: true,
//   speed: 300,
//   asNavFor: '.slider-nav',
//   rtl: true,
// });
// $('.slider-nav').slick({
//   slidesToShow: 3,
//   slidesToScroll: 1,
//   asNavFor: '.slider-for',
//   autoplay: true,
//   speed: 300,
//   dots: true,
//   centerMode: true,
//   focusOnSelect: true,
//     rtl: true,
// });

// // $(".autoplay")
// //   .slick({
// //     slidesToShow: 1,
// //     slidesToScroll: 1,
// //     autoplay: true,
// //     autoplaySpeed: 2300,
// //     rtl:true
// //   }).slickAnimation();
// // ////autoplay 2
(function ($) {
    "use strict";

    if (screen.width <= 350) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 768) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 991) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width >= 991) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }

})(jQuery);

// $(document).ready(function() {

// 	$('.image-popup-vertical-fit').magnificPopup({
// 		type: 'image',
// 		closeOnContentClick: true,
// 		mainClass: 'mfp-img-mobile',
// 		image: {
// 			verticalFit: true
// 		}
		
// 	});

// 	$('.image-popup-fit-width').magnificPopup({
// 		type: 'image',
// 		closeOnContentClick: true,
// 		image: {
// 			verticalFit: false
// 		}
// 	});

// 	$('.image-popup-no-margins').magnificPopup({
// 		type: 'image',
// 		closeOnContentClick: true,
// 		closeBtnInside: false,
// 		fixedContentPos: true,
// 		mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
// 		image: {
// 			verticalFit: true
// 		},
// 		zoom: {
// 			enabled: true,
// 			duration: 300 // don't foget to change the duration also in CSS
// 		}
// 	});
  
// 	$('.videoplay').magnificPopup({
// 		type: 'iframe',
// 		iframe: {
// 			markup: '<div class="mfp-iframe-scaler">' +
// 				'<div class="mfp-close"></div>' +
// 				'<iframe class="mfp-iframe" frameborder="0" allowfullscreen></iframe>' +
// 				'</div>', // HTML markup of popup, `mfp-close` will be replaced by the close button

// 			patterns: {
// 				youtube: {
// 					index: 'youtube.com/', 
// 					id: 'v=',
// 					src: 'https://www.youtube.com/embed/%id%?autoplay=1' // URL that will be set as a source for iframe.
// 				},
// 				vimeo: {
// 					index: 'vimeo.com/',
// 					id: '/',
// 					src: '//player.vimeo.com/video/%id%?autoplay=1'
// 				},
// 				gmaps: {
// 					index: '//maps.google.',
// 					src: '%id%&output=embed'
// 				}

// 				// you may add here more sources

// 			},

// 			srcAction: 'iframe_src', // Templating object key. First part defines CSS selector, second attribute. "iframe_src" means: find "iframe" and set attribute "src".
// 		}
// 	});

// });

$(document).ready(function() {
	$('.popup-gallery').magnificPopup({
		delegate: 'a',
		type: 'image',
		tLoading: 'Loading image #%curr%...',
		mainClass: 'mfp-img-mobile',
		gallery: {
			enabled: true,
			navigateByImgClick: true,
			preload: [0,1] // Will preload 0 - before current, and 1 after the current image
		},
		image: {
			tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
			titleSrc: function(item) {
				return item.el.attr('title') + ' by Marsel Van Oosten';
			}
		}
	});
});
// // end slider
// ////////////////////////
// // start animation scroll
AOS.init();
// // end animation scroll
// //////////////////////////////
// // // start auto type
// document.addEventListener("DOMContentLoaded", function() {
//   const exampleText = ['عميد الكليه'];
//   const exampleTyping = new AutoTyping('.auto', exampleText, {
//       typeSpeed: 50,
//       deleteSpeed: 50,
//       waitBeforeDelete: 2000,
//       waitBetweenWords: 500,
//   });
//   exampleTyping.start()
// });
// // ///////////////////////////////

// // start counter
//      // count in who us slide

// // end count in who us slide


// // end counter 
const ratingStars = [...document.getElementsByClassName("rating__star")];
const ratingResult = document.querySelector(".rating__result");

printRatingResult(ratingResult);

function executeRating(stars, result) {
   const starClassActive = "rating__star fas fa-star";
   const starClassUnactive = "rating__star far fa-star";
   const starsLength = stars.length;
   let i;
   stars.map((star) => {
      star.onclick = () => {
         i = stars.indexOf(star);

         if (star.className.indexOf(starClassUnactive) !== -1) {
            printRatingResult(result, i + 1);
            for (i; i >= 0; --i) stars[i].className = starClassActive;
         } else {
            printRatingResult(result, i);
            for (i; i < starsLength; ++i) stars[i].className = starClassUnactive;
         }
      };
   });
}

function printRatingResult(result, num = 0) {
   result.textContent = `${num}/5`;
}

executeRating(ratingStars, ratingResult);