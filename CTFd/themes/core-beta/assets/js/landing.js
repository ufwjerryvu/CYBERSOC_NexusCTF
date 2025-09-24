function updateCountdown() {
    const startDate = new Date('2025-09-29T12:00:00+11:00').getTime();
    const endDate = new Date('2025-10-02T12:00:00+11:00').getTime();
    const now = new Date().getTime();

    let targetDate;
    let titleText;

    if (now < startDate) {
        targetDate = startDate;
        titleText = "Competition Starts In";
    } else if (now >= startDate && now < endDate) {
        targetDate = endDate;
        titleText = "Competition Ends In";
    } else {
        document.querySelector('.nx-countdown-title').textContent = "Competition Complete";
        document.getElementById('countdown').style.display = "none";
        return;
    }

    document.querySelector('.nx-countdown-title').textContent = titleText;

    const difference = targetDate - now;
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();
  
// Accordion functionality
function toggleAccordion(header) {
    const item = header.parentElement;
    const allItems = document.querySelectorAll('.nx-accordion-item');
    
    // Close all other accordion items
    allItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
        }
    });
    
    // Toggle current item
    item.classList.toggle('active');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});