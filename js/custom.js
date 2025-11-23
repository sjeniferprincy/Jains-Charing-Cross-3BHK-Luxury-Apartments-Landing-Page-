
"use strict"; // Start of use strict

	//Revolution slider
	function revolutionSliderActiver () {
		if ($('.rev_slider_wrapper #slider1').length) {
			jQuery("#slider1").revolution({
				sliderType:"standard",
				sliderLayout:"auto",
				
				delay:5000,
				navigation: {
					arrows:{enable:false,
							left: {
	                        h_align: "left",
	                        v_align: "center",
	                        h_offset: 60,
	                        v_offset: 0
	                    },
	                    right: {
	                        h_align: "right",
	                        v_align: "center",
	                        h_offset: 60,
	                        v_offset: 0
	                    }

					} 
				}, 
	            gridwidth: [1200, 940, 720, 480],
	            gridheight: [700, 600, 550, 450],
	            lazyType: "none",
	            parallax: {
	                type: "mouse",
	                origo: "slidercenter",
	                speed: 2000,
	                levels: [2, 3, 4, 5, 6, 7, 12, 16, 10, 50],
	            },
	            shadow: 0,
	            spinner: "off",
	            stopLoop: "off",
	            stopAfterLoops: -1,
	            stopAtSlide: -1,
	            shuffle: "off",
	            autoHeight: "off",
	            hideThumbsOnMobile: "off",
	            hideSliderAtLimit: 0,
	            hideCaptionAtLimit: 0,
	            hideAllCaptionAtLilmit: 0,
	            debugMode: false,
	            fallbacks: {
	                simplifyAll: "off",
	                nextSlideOnWindowFocus: "off",
	                disableFocusListener: false,
	            }
			});
		};
	}


	//LightBox / Fancybox
	if($('.lightbox-image').length) {
		$('.lightbox-image').fancybox({
			openEffect  : 'fade',
			closeEffect : 'fade',
			helpers : {
				media : {}
			}
		});
	}

	//Four Item Carousel
	if ($('.four-item-carousel').length) {
		$('.four-item-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: [ '<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:2
				},
				800:{
					items:2
				},
				1024:{
					items:3
				},
				1200:{
					items:4
				}
			}
		});    		
	}
		//1 Item Carousel
		if ($('.one-item-carousel').length) {
			$('.one-item-carousel').owlCarousel({
				loop:true,
				margin:30,
				nav:true,
				smartSpeed: 700,
				autoplay: 4000,
				navText: [ '<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>' ],
				responsive:{
					0:{
						items:1
					},
					600:{
						items:1
					},
					800:{
						items:1
					},
					1024:{
						items:1
					},
					1200:{
						items:1
					}
				}
			});    		
		}
	
function GalleryFancyboxActivator () {
 var galleryFcb = $('.fancybox');
 if(galleryFcb.length){
   galleryFcb.fancybox({
     openEffect  : 'elastic',
     closeEffect : 'elastic',
     helpers : {
       media : {}
     }
   });
 }
}

//Filter-list
if($('.filter-list').length){
$('.filter-list').mixItUp({});
}

	//Four Item Carousel
	
	//Instance of fuction while Document ready event	
	jQuery(document).on('ready', function () {
		(function ($) {
			revolutionSliderActiver();		
			GalleryFancyboxActivator();
			
		})(jQuery);
	});


	//Instance of fuction while Window Scroll event
	// jQuery(window).on('scroll', function () {	
	// 	(function ($) {
	// 		stickyHeader();
	// 		factCounter();
	// 	})(jQuery);
	// });
