
// MOBILE MENU

const menuIcon = document.getElementById("menuIcon");
const navMenu = document.getElementById("navMenu");

menuIcon.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("#navMenu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// SCOOTY ENQUIRY BUTTON

function selectScooty(model) {

    document.getElementById("enquiryType").value =
        "New Scooty Purchase";

    document.getElementById("scootyModel").value = model;

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });

}


// WHATSAPP BOOKING FORM

document.getElementById("bookingForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;

        const phone = document.getElementById("customerPhone").value;

        const enquiry = document.getElementById("enquiryType").value;

        const model = document.getElementById("scootyModel").value;

        const message = document.getElementById("customerMessage").value;


        // CHANGE YOUR WHATSAPP NUMBER HERE

        const whatsappNumber = "918708591233"; // Replace with your WhatsApp number


        const whatsappMessage =

            "Hello Krishna Auto Care!\n\n" +

            "New Enquiry\n\n" +

            "Customer Name: " + name + "\n" +

            "Phone Number: " + phone + "\n" +

            "Enquiry Type: " + enquiry + "\n" +

            "Scooty Model: " + model + "\n" +

            "Message: " + message;


        const whatsappURL =

            "https://wa.me/" +

            whatsappNumber +

            "?text=" +

            encodeURIComponent(whatsappMessage);


        window.open(whatsappURL, "_blank");

    }
);

function bookFreeTestRide() {
    document.getElementById("enquiryType").value = "Test Ride Enquiry";
}
