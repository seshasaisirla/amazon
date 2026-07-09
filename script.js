let cart = 0;

function addCart(){

    cart++;

    document.getElementById("count").innerHTML = cart;

    alert("Product added to cart!");

}

// Shop Now Button

document.querySelector(".hero button").addEventListener("click",function(){

    document.querySelector(".products").scrollIntoView({

        behavior:"smooth"

    });

});