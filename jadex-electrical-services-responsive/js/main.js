document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    function closeMenu() {
        if (menuButton && navigation) {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    }

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            const clickedInsideMenu = navigation.contains(event.target);
            const clickedButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedButton) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const formData = new FormData(contactForm);

            const name = formData.get("name");
            const email = formData.get("email");
            const phone = formData.get("phone");
            const service = formData.get("service");
            const message = formData.get("message");

            const subject = encodeURIComponent(
                "Website Enquiry - " + service
            );

            const body = encodeURIComponent(
                "NEW ENQUIRY FROM THE JADEX ELECTRICAL SERVICES WEBSITE\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Phone: " + phone + "\n" +
                "Service Required: " + service + "\n\n" +
                "Message:\n" + message
            );

            const mailtoLink =
                "mailto:musisigerald66@gmail.com?subject=" +
                subject +
                "&body=" +
                body;

            const formMessage = document.getElementById("formMessage");

            if (formMessage) {
                formMessage.textContent =
                    "Your email application is opening with your enquiry prepared. Please send the email to complete your enquiry.";
            }

            window.location.href = mailtoLink;
        });
    }
});