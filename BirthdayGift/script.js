document.addEventListener("DOMContentLoaded", function() {
    const heartButton = document.getElementById('heart-button');
    const giftImage = document.getElementById('gift-image');
    const giftMusic = document.getElementById('gift-music');
    const revealTitle = document.getElementById('reveal-title');
    const revealMessage = document.getElementById('reveal-message');

    // Content that is revealed after the click
    const revealedTitleText = "Our Story, Our Love!";
    const revealedMessageText = "Nidhi, this picture captures a moment I cherish. Every time I see it, I'm reminded of the joy you bring into my life. Let's make many more beautiful memories together. Happy Birthday, my love.";
    
    // The main reveal function
    function unlockGift() {
        if (heartButton.classList.contains('unlocked')) {
            // If already revealed, do nothing
            return;
        }

        // 1. Play Music
        giftMusic.play(); 

        // 2. Hide the Heart button
        heartButton.classList.add('unlocked');
        
        // 3. Reveal the Special Message
        revealTitle.textContent = revealedTitleText;
        revealTitle.style.opacity = 1;
        revealMessage.innerHTML = revealedMessageText;
        
        // Bonus: Make the image 'pop'
        giftImage.style.transform = 'scale(1.05)';
        setTimeout(() => {
            giftImage.style.transform = 'scale(1.0)';
        }, 300);
    }

    heartButton.addEventListener('click', unlockGift);
});