$(document).ready((function () {
	initMenu();
	initAccordion();
	initTestimonialSlider();
}));


function initTestimonialSlider() {
	$(".testimonial-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 'auto',
			spaceBetween: 18,
			pagination: {
				el: $(self).closest('.testimonial-slider').find(".swiper-pagination").get(0),
				type: "progressbar",
				clickable: true,
			},
			breakpoints: {
			  1024: {
				spaceBetween: 32,
			  },
			},
		});
	});
}

function initMenu(){
	$('.menu__item').each(function () {
		if ($(this).find('.sub-menu').length) {
			$(this).addClass('has-submenu');
		}
	});

	$('.menu__link').on('click', function (e) {
		if ($(this).siblings('.sub-menu').length && !$(this).closest('.menu__item').hasClass('submenu-open')) {
			e.preventDefault();
			$(this).closest('.menu__item').addClass('submenu-open');
			$(this).closest('.menu__item').siblings('li.submenu-open').find('.menu__item.submenu-open').removeClass('submenu-open');
			$(this).closest('.menu__item').siblings('li.submenu-open').removeClass('submenu-open');
		}
	});

	$('.nav-opener').on('click', function(e) {
		e.preventDefault();
		$('body').toggleClass('nav-active');
	});
};

function initAccordion() {
	$('.accordion__item:not(.open) .accordion__expanded').hide();
	$('.accordion__item .accordion__title').on('click', function () {
		var item = $(this).closest('.accordion__item')[0];
		$(this).closest('.accordion__item').toggleClass('open');
		if ($(this).closest('.accordion__item').hasClass('open')) {
			$(this).closest('.accordion__item').find('.accordion__expanded').stop().slideDown();
			$(this).closest('.accordion__item').closest('.accordion').find('.accordion__item').each(function () {
				if (this != item) {
					$(this).removeClass('open').find('.accordion__expanded').stop().slideUp()
				}
			});
		} else {
			$(this).closest('.accordion__item').find('.accordion__expanded').stop().slideUp();
		}
	});
}