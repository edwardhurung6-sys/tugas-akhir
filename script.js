// ==========================================
// SCRIPT.JS
// Website Universitas Handayani Makassar
// Nama  : Edward Lalong Todo Balik Hurung
// NPM   : 2024020012
// ==========================================


// ===============================
// Back To Top
// ===============================

$(document).ready(function(){


    $("#topBtn").hide();


    $(window).scroll(function(){


        if($(this).scrollTop() > 200){

            $("#topBtn").fadeIn();

        }else{

            $("#topBtn").fadeOut();

        }


    });



    $("#topBtn").click(function(){


        $("html, body").animate({

            scrollTop:0

        },800);


    });



});




// ===============================
// Efek Header Saat Scroll
// ===============================


$(window).scroll(function(){


    if($(window).scrollTop() > 50){


        $("header").css({

            "background":"#001f4d",

            "box-shadow":
            "0 5px 10px rgba(0,0,0,0.3)"

        });


    }else{


        $("header").css({

            "background":"#0d2c6c",

            "box-shadow":
            "0 2px 8px rgba(0,0,0,.2)"

        });


    }


});




// ===============================
// Animasi Card
// ===============================


$(".card").hover(function(){


    $(this).css({

        "transform":"translateY(-10px)",

        "transition":"0.3s"

    });


},function(){


    $(this).css({

        "transform":"translateY(0)"

    });


});




// ===============================
// Animasi Tombol
// ===============================


$(".btn").hover(function(){


    $(this).css({

        "transform":"scale(1.05)",

        "transition":"0.3s"

    });


},function(){


    $(this).css({

        "transform":"scale(1)"

    });


});




// ===============================
// Animasi Halaman Dibuka
// ===============================


$(document).ready(function(){


    $("body").css({

        "opacity":"1"

    });


});




// ===============================
// Validasi Form Pendaftaran
// ===============================


$("#formPendaftaran").submit(function(e){


    let nama = $("#nama").val();

    let email = $("#email").val();

    let hp = $("#hp").val();



    if(nama=="" || email=="" || hp==""){


        alert(
        "Data pendaftaran belum lengkap!"
        );


        e.preventDefault();


    }else{


        alert(
        "Pendaftaran berhasil dikirim."
        );


    }


});