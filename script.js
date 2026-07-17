document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');

    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            burger.classList.toggle('toggle'); // For burger animation
        });

        // Close nav when a link is clicked (for single-page navigation or after navigating)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                burger.classList.remove('toggle');
            });
        });
    }

    // Pricing Plan Toggle (Monthly/Annually)
    const monthlyBtn = document.querySelector('.toggle-btn[data-period="monthly"]');
    const annuallyBtn = document.querySelector('.toggle-btn[data-period="annually"]');
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const annuallyPrices = document.querySelectorAll('.annually-price');

    if (monthlyBtn && annuallyBtn && monthlyPrices.length && annuallyPrices.length) {
        function showMonthlyPrices() {
            monthlyBtn.classList.add('active');
            annuallyBtn.classList.remove('active');
            monthlyPrices.forEach(el => el.classList.remove('hidden'));
            annuallyPrices.forEach(el => el.classList.add('hidden'));
        }

        function showAnnuallyPrices() {
            annuallyBtn.classList.add('active');
            monthlyBtn.classList.remove('active');
            monthlyPrices.forEach(el => el.classList.add('hidden'));
            annuallyPrices.forEach(el => el.classList.remove('hidden'));
        }

        monthlyBtn.addEventListener('click', showMonthlyPrices);
        annuallyBtn.addEventListener('click', showAnnuallyPrices);

        // Initialize to monthly on load
        showMonthlyPrices();
    }

    // Job Listing Filters
    const industryFilter = document.getElementById('industryFilter');
    const locationFilter = document.getElementById('locationFilter');
    const typeFilter = document.getElementById('typeFilter');
    const jobCardsGrid = document.getElementById('jobCardsGrid');

    if (industryFilter && locationFilter && typeFilter && jobCardsGrid) {
        function filterJobs() {
            const selectedIndustry = industryFilter.value;
            const selectedLocation = locationFilter.value;
            const selectedType = typeFilter.value;

            const jobCards = jobCardsGrid.querySelectorAll('.job-card');

            jobCards.forEach(card => {
                const cardIndustry = card.dataset.industry;
                const cardLocation = card.dataset.location;
                const cardType = card.dataset.type;

                const industryMatch = selectedIndustry === '' || selectedIndustry === cardIndustry;
                const locationMatch = selectedLocation === '' || selectedLocation === cardLocation;
                const typeMatch = selectedType === '' || selectedType === cardType;

                if (industryMatch && locationMatch && typeMatch) {
                    card.style.display = 'flex'; // Show card
                } else {
                    card.style.display = 'none'; // Hide card
                }
            });
        }

        industryFilter.addEventListener('change', filterJobs);
        locationFilter.addEventListener('change', filterJobs);
        typeFilter.addEventListener('change', filterJobs);

        // Initial filter on page load
        filterJobs();
    }
});
