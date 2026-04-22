document.addEventListener("DOMContentLoaded", function () {

    // ===== SIDEBAR TOGGLE =====
    const menuBtn = document.querySelector(".menu-btn");
    const sidebar = document.querySelector("aside");

    if (menuBtn && sidebar) {
        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("hide");
        });
    }


    // ===== CHIP BUTTONS =====
    const chips = document.querySelectorAll(".chip");

    chips.forEach(function (chip) {
        chip.addEventListener("click", function () {

            chips.forEach(function (c) {
                c.classList.remove("active");
            });

            chip.classList.add("active");

        });
    });


    // ===== SEARCH FUNCTION =====
    const searchForm = document.querySelector(".search-form");
    const searchInput = document.querySelector(".search-form input");

    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const value = searchInput.value.trim();

            if (value === "") {
                alert("Type something to search");
            } else {
                alert("Searching for: " + value);
            }

        });
    }


    // ===== VIDEO CLICK =====
    const videos = document.querySelectorAll(".video-card");

    videos.forEach(function (video) {
        video.addEventListener("click", function () {
            alert("Opening video...");
        });
    });

});