jQuery(document).ready(function() {
	$('.carousel').carousel({
        // interval: 3000
    });

    $('#carousel_segm_mobs').carousel({
        pause: true,
        interval: false
    });

	// Carousel Controls
	$("#next_segm").click(function(){
	    $("#carousel_segm_mobs").carousel("next");
	});
	$("#prev_segm").click(function(){
	    $("#carousel_segm_mobs").carousel("prev");
	});

	// Carousel Controls Partners
	$("#next_partn").click(function(){
	    $('#carousel_partners_slick_slider').slick('slickNext');
	});
	$("#prev_partn").click(function(){
	    $('#carousel_partners_slick_slider').slick('slickPrev');
	});
	$("#next_partn_2").click(function(){
	    $('#carousel_partners_2_slick_slider').slick('slickNext');
	});
	$("#prev_partn_2").click(function(){
	    $('#carousel_partners_2_slick_slider').slick('slickPrev');
	});

	$('#carousel_segm_mobs').on('slide.bs.carousel', function (e) {
	    var $e = $(e.relatedTarget);
	    var idx = $e.index();
	    var hov_div = $e[0].attributes[1].value;
	    var itemsPerSlide = 4;
	    var totalItems = $('.carousel-item.segments').length;
	    if (idx >= totalItems-(itemsPerSlide-1)) {
	        var it = itemsPerSlide - (totalItems - idx);
	        for (var i=0; i<it; i++) {
	            if (e.direction=="left") {
	                $('.carousel-item.segments').eq(i).appendTo('.carousel-inner.segments');
	            } else {
	                $('.carousel-item.segments').eq(0).appendTo('.carousel-inner.segments');
	            }
	        }
	    }
	});

	$(function() {
      	$("#carousel_partners").swipe( {
	        swipe:function(event, direction, distance, duration, fingerCount, fingerData) {
	          	if(direction=='left'){
	          		$("#carousel_partners").carousel("prev");
	          	}else if(direction=='right'){
	          		$("#carousel_partners").carousel("next");
	          	}
	        },
	        swipeStatus:function(event, phase, direction, distance, duration, fingers, fingerData, currentDirection){},
	        threshold:0
      	});
      	$("#carousel_segm_mobs").swipe( {
	        swipe:function(event, direction, distance, duration, fingerCount, fingerData) {
	          	if(direction=='left'){
	          		$("#carousel_segm_mobs").carousel("next");
	          	}else if(direction=='right'){
	          		$("#carousel_segm_mobs").carousel("prev");
	          	}
	        },
	        swipeStatus:function(event, phase, direction, distance, duration, fingers, fingerData, currentDirection){},
	        threshold:0
      	});
	});

	var slidesToShow = 4;

	$('#carousel_partners_slick_slider').slick({
		dots: false,
		infinite: true,
		prevArrow: false,
    	nextArrow: false,
		speed: 300,
		slidesToShow: slidesToShow,
		slidesToScroll: 1,
		swipeToSlide: true,
		touchThreshold: 3,
		touchMove: false,
		responsive: [
		    {
		      	breakpoint: 990,
		      	settings: {
		        	slidesToShow: 3,
		      	}
		    },
		    {
		      	breakpoint: 770,
		      	settings: {
		        	slidesToShow: 2,
		      	}
		    },
		    {
		      	breakpoint: 576,
		      	settings: {
		        	slidesToShow: 1,
		      	}
		    }
	    ]
	});

	$('#carousel_partners_2_slick_slider').slick({
		dots: false,
		infinite: true,
		prevArrow: false,
    	nextArrow: false,
		speed: 300,
		slidesToShow: slidesToShow,
		slidesToScroll: 1,
		swipeToSlide: true,
		touchThreshold: 3,
		touchMove: false,
		responsive: [
		    {
		      	breakpoint: 990,
		      	settings: {
		        	slidesToShow: 3,
		      	}
		    },
		    {
		      	breakpoint: 770,
		      	settings: {
		        	slidesToShow: 2,
		      	}
		    },
		    {
		      	breakpoint: 576,
		      	settings: {
		        	slidesToShow: 1,
		      	}
		    }
	    ]
	});

});