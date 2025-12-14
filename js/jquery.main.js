$(document).ready((function () {
	initMenu();
	initAccordion();
	headerScrollUp();
	initChart();
	initProgressBar();
	initPostSlider();
	initCountAnimation();
	initIsotope();
	initImageSlider();
	initServiceSlider();
	initHeroSlider();
	initTestimonialSlider();
	initStoriesSlider();
	initVideoPoster();
	initHeroGallery();
}));

function initVideoPoster() {
	$('.hero-tile .bg-stretch video').on('ended', function () {
		$('.hero-tile .bg-stretch').addClass('show');
	});
}

function initHeroGallery() {
	var swiper = new Swiper(".thumbs-slider", {
		spaceBetween: 20,
		slidesPerView: 3,
		freeMode: true,
		direction: 'vertical',
		watchSlidesProgress: true,
	});
	var swiper2 = new Swiper(".main-slider", {
		spaceBetween: 10,
		effect: 'fade',
		fadeEffect: {
			crossFade: true
		},
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
		thumbs: {
			swiper: swiper,
		},
	});
}

function initHeroSlider() {
	$(".hero-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 'auto',
			spaceBetween: 30,
			effect: 'fade',
			fadeEffect: {
				crossFade: true
			},
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: $(self).closest('.hero-slider').find(".swiper-pagination").get(0),
				clickable: true,
			},
		});
	});
}

function initIsotope() {
	var $grid = $('.isotope-grid');
	$grid.isotope({
		itemSelector: '.isotope-grid__item',
		masonry: {
			columnWidth: '.grid-sizer',
			layoutMode: 'fitRows'
		}
	});

	var filterFns = {
		ium: function () {
			var name = $(this).find('.name').text();
			return name.match(/ium$/);
		}
	};

	$('.filter-group').on('click', 'button', function () {
		var filterValue = $(this).attr('data-filter');
		filterValue = filterFns[filterValue] || filterValue;
		$grid.isotope({ filter: filterValue });
	});

	$('.filter-group').each(function (i, buttonGroup) {
		var $buttonGroup = $(buttonGroup);
		$buttonGroup.on('click', 'button', function () {
			$buttonGroup.find('.is-checked').removeClass('is-checked');
			$(this).addClass('is-checked');
		});
	});
}

function initImageSlider() {
	$(".image-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 'auto',
			spaceBetween: 40,
			pagination: {
				el: $(self).closest('.image-slider').find(".swiper-pagination").get(0),
				clickable: true,
			},
		});
	});
}

function initCountAnimation() {
	function countStart(parent) {
		const $counters = $(parent).find(".highlight-item__num");
		console.log(parent);

		options = {
			useEasing: true,
			useGrouping: true,
			separator: ",",
			decimal: ".",
			formattingFn: function (value) {
				if (value >= 1000) {
					return Math.floor(value / 1000) + "k+";
				} else {
					return Math.floor(value) + "+";
				}
			}
		};

		$counters.each(function () {
			const value = this.dataset.value;
			const counter = new CountUp(this, value, options);
			counter.start();
		});
	}

	$(".highlight-item").each(function () {
		const $parent = $(this);
		new Waypoint({
			element: this,
			handler: function () {
				countStart($parent);
				this.destroy(); //for once
			},
			offset: '90%'
		});
	});

}

function initProgressBar() {
	function animateProgressBar() {
		$('.progress-bar__line:not(.animated)').each(function () {
			var $this = $(this);
			if ($this.offset().top < $(window).scrollTop() + $(window).height()) {
				var width = $this.data('width');
				$this.css('width', width).addClass('animated');
			}
		});
	}

	animateProgressBar();
	$(window).on('scroll', function () {
		animateProgressBar();
	});
};

function initChart() {
	$('#myDoughnutChart').each(function () {
		var ctx = this;
		var myDoughnutChart = new Chart(this, {
			type: 'doughnut',
			data: {
				labels: ['Income', 'Expense'],
				datasets: [{
					data: [30, 70], //  Income/Expense
					backgroundColor: [
						'#0d408d', // Income
						'#45d4d8'  // Expense
					],
					borderWidth: 0,
				}]
			},
			options: {
				aspectRatio: 1.3,
				responsive: true,
				plugins: {
					legend: {
						position: 'right',
						align: 'start',
						labels: {
							boxWidth: 20,
							padding: 12,
							usePointStyle: true,
						},
					},
					title: {
						display: true,
					}
				},
				cutout: '60%'
			},
		});
	});
}

function headerScrollUp() {
	var lastScrollTop = jQuery(window).scrollTop();
	jQuery(window).on('scroll', function (event) {
		var st = jQuery(window).scrollTop();
		if (st > lastScrollTop && st > jQuery('.header').innerHeight()) {
			jQuery('.header').addClass('header--hidden');
		} else {
			jQuery('.header').removeClass('header--hidden');
		}
		lastScrollTop = st;

		if (st > 0) {
			jQuery('.header').addClass('header--fixed');
		} else {
			jQuery('.header').removeClass('header--fixed');
		}
	});
}

function initPostSlider() {
	$(".post-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 1,
			spaceBetween: 30,
			loop: true,
			navigation: {
				nextEl: $(self).closest('.post-slider').find(".slider-btn__next").get(0),
				prevEl: $(self).closest('.post-slider').find(".slider-btn__prev").get(0),
			},
		});
	});
}

function initServiceSlider() {
	$(".service-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 1,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			navigation: {
				nextEl: $(self).closest('.service-slider').find(".slider-btn__next").get(0),
				prevEl: $(self).closest('.service-slider').find(".slider-btn__prev").get(0),
			},
		});
	});
}

function initStoriesSlider() {
	$(".stories-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 1,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			navigation: {
				nextEl: $(self).closest('.slider').find(".slider-btn__next").get(0),
				prevEl: $(self).closest('.slider').find(".slider-btn__prev").get(0),
			},
			breakpoints: {
				768: {
					slidesPerView: 2,
				},
			},
		});
	});
}

function initTestimonialSlider() {
	$(".testimonial-slider").each(function () {
		const self = this;
		var swiper = new Swiper(this, {
			slidesPerView: 'auto',
			spaceBetween: 40,
			pagination: {
				el: $(self).closest('.testimonial-slider').find(".swiper-pagination").get(0),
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

function initMenu() {
	$('.menu__item').each(function () {
		if ($(this).find('.sub-menu').length) {
			$(this).addClass('has-submenu');
		}
	});

	$('.sub-arrow').on('click', function (e) {
		var $menuItem = $(this).closest('.menu__item');
		if ($menuItem.find('.sub-menu').length) {
			e.preventDefault();
			$menuItem.toggleClass('submenu-open');
			$menuItem.siblings('.submenu-open').removeClass('submenu-open');
		}
	});
	

	$('.nav-opener').on('click', function (e) {
		e.preventDefault();
		$('body').toggleClass('nav-active');
	});

	$('.menu-overlay').on('click', function () {
		$('body').removeClass('nav-active');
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