
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("menuSearch");
    const filterButtons = document.querySelectorAll(".filter");
    const menuCards = document.querySelectorAll(".menu-card");
    const categorySections = document.querySelectorAll(".category-section");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "all";

    function updateMenu() {

        const searchText = searchInput.value.toLowerCase().trim();
        let resultsFound = 0;

        menuCards.forEach(function (card) {

            const name = card.querySelector("h4").textContent.toLowerCase();
            const description = card.querySelector("p").textContent.toLowerCase();
            const category = card.getAttribute("data-category");

            // Check if food matches the search
            const searchMatch =
                name.includes(searchText) ||
                description.includes(searchText);

            // Check if food matches the selected category
            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            // Both conditions must be true
            const showCard = searchMatch && categoryMatch;

            card.hidden = !showCard;

            // Highlight matching food
            card.classList.toggle("search-match", showCard && searchText !== "");

            // Highlight selected category
            card.classList.toggle(
                "category-selected",
                showCard && selectedCategory !== "all"
            );

            if (showCard) {
                resultsFound++;
            }
        });

        // Hide empty category sections
        categorySections.forEach(function (section) {

            const visibleCards = section.querySelectorAll(
                ".menu-card:not([hidden])"
            );

            section.hidden = visibleCards.length === 0;
        });

        // Display message if nothing matches
        noResults.hidden = resultsFound !== 0;
    }

    // SEARCH FUNCTION
    searchInput.addEventListener("input", updateMenu);

    // CATEGORY BUTTON FUNCTION
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.getAttribute("data-filter");

            // Update active button
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            updateMenu();
        });
    });

    // Display all food when page loads
    updateMenu();

});

