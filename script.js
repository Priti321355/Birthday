document.addEventListener('DOMContentLoaded', () => {
    // --- Global Audio & Unmute Button ---
    const backgroundMusic = document.getElementById('backgroundMusic');
    const unmuteButton = document.getElementById('unmuteButton');
    let userInteracted = false; // Flag to track first user interaction

    unmuteButton.addEventListener('click', () => {
        backgroundMusic.muted = false; // Unmute the music
        backgroundMusic.play().catch(e => console.log("Music play failed:", e));
        unmuteButton.style.display = 'none'; // Hide the unmute button
        userInteracted = true;

        // Optionally, start confetti here on first interaction
        triggerConfetti();
    });

    // Initial state: ensure music is muted and button is visible
    backgroundMusic.muted = true;
    backgroundMusic.pause(); // Pause initial autoplay as it might still try to play muted

    // --- Confetti Animation ---
    function createConfettiPiece() {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5 seconds
        confetti.style.animationDelay = Math.random() * 2 + 's'; // Delay for staggered fall
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 75%)`; // Random color
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`; // Random size
        document.getElementById('confetti-container').appendChild(confetti);

        // Remove confetti after animation to prevent DOM clutter
        confetti.addEventListener('animationend', () => {
            confetti.remove();
        });
    }

    function triggerConfetti(count = 50) {
        const confettiContainer = document.getElementById('confetti-container');
        if (confettiContainer) {
            for (let i = 0; i < count; i++) {
                createConfettiPiece();
            }
        }
    }
    // You can call triggerConfetti() on page load or after a specific action (like clicking unmute)
    // For now, it's called on unmuteButton click.


    // --- Mood-Based Music Player ---
    const moodButtons = document.querySelectorAll('.mood-btn');
    const currentMoodName = document.getElementById('currentMoodName');

    const moodTracks = {
        chill: 'music/default-chill.mp3',
        party: 'music/happy-party.mp3',
        nostalgia: 'music/sweet-memories.mp3'
    };

    function setMoodMusic(mood) {
        if (moodTracks[mood]) {
            backgroundMusic.src = moodTracks[mood];
            if (userInteracted) { // Only play if user has interacted
                backgroundMusic.play().catch(error => console.log("Autoplay prevented after mood change:", error));
            }
            currentMoodName.textContent = mood.charAt(0).toUpperCase() + mood.slice(1);

            moodButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelector(`.mood-btn[data-mood="${mood}"]`).classList.add('active');
        }
    }

    moodButtons.forEach(button => {
        button.addEventListener('click', () => {
            const mood = button.dataset.mood;
            setMoodMusic(mood);
            // Ensure music is unmuted if user clicks mood button before unmute button
            if (!userInteracted) {
                backgroundMusic.muted = false;
                backgroundMusic.play().catch(e => console.log("Play failed on first mood click:", e));
                userInteracted = true;
                unmuteButton.style.display = 'none'; // Hide if unmuted via mood button
            }
        });
    });

    // Set initial active mood visually
    setMoodMusic('chill');


    // --- Memory Carousel ---
    const memoryCarousel = document.querySelector('.memory-carousel');
    const prevMemoryBtn = document.getElementById('prevMemory');
    const nextMemoryBtn = document.getElementById('nextMemory');
    const scrollAmount = 320; // Card width + gap (300px + 20px)

    if (memoryCarousel) {
        prevMemoryBtn.addEventListener('click', () => {
            memoryCarousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        nextMemoryBtn.addEventListener('click', () => {
            memoryCarousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }


    // --- Interactive Quiz ---
    const pritiQuiz = document.getElementById('pritiQuiz');
    const quizResult = document.getElementById('quizResult');

    const correctAnswers = {
        q1: 'pink', // Example correct answer
        q2: 'maldives' // Example correct answer
    };

    if (pritiQuiz) {
        pritiQuiz.addEventListener('submit', (e) => {
            e.preventDefault();
            let score = 0;
            const formData = new FormData(pritiQuiz);

            for (let [question, answer] of Object.entries(correctAnswers)) {
                if (formData.get(question) === answer) {
                    score++;
                }
            }

            quizResult.classList.remove('correct');
            if (score === Object.keys(correctAnswers).length) {
                quizResult.textContent = `Amazing! You got ${score} out of ${Object.keys(correctAnswers).length} correct! You truly know Priti! 🎉`;
                quizResult.classList.add('correct');
                // Optional: Trigger confetti for perfect score
                triggerConfetti(100);
            } else {
                quizResult.textContent = `You got ${score} out of ${Object.keys(correctAnswers).length} correct. Keep trying! 😉`;
            }
            quizResult.classList.add('show');
            quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }


    // --- My Special Message (Typed.js) ---
    const typedMessageElement = document.getElementById('typedMessage');
    if (typedMessageElement) {
        const myMessageText = "My dearest Priti, words cannot fully express how much you mean to me. Every moment with you is a treasure, and your smile brightens my world. Wishing you the happiest of birthdays, filled with all the joy and love you deserve. Here's to many more unforgettable years together! Happy Birthday, my love! ❤️";

        let typed = new Typed(typedMessageElement, {
            strings: [myMessageText],
            typeSpeed: 30,
            backSpeed: 10,
            startDelay: 1000,
            loop: false,
            showCursor: true,
            cursorChar: '|',
        });
    }

    // --- Surprise Reveal ---
    const surpriseRevealSection = document.querySelector('.surprise-reveal-section');
    const riddleAnswerInput = document.getElementById('riddleAnswer');
    const checkRiddleButton = document.getElementById('checkRiddle');
    const surpriseContent = document.getElementById('surpriseContent');
    const correctRiddleAnswer = 'echo'; // The answer to "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?"

    checkRiddleButton.addEventListener('click', () => {
        if (riddleAnswerInput.value.toLowerCase().trim() === correctRiddleAnswer) {
            surpriseContent.classList.remove('hidden');
            surpriseRevealSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            triggerConfetti(70); // More confetti for the grand reveal!
        } else {
            alert('Hmm, not quite! Think carefully... What speaks without a mouth and hears without ears?');
            riddleAnswerInput.value = ''; // Clear input
        }
    });

    // Optional: Make the surprise section initially hidden and reveal it with a trigger
    // For now, it's just hidden by default with a class `hidden` on the section itself in HTML
    // You could add an icon or link somewhere that when clicked, removes the 'hidden' class from `surprise-reveal-section`
    // and then shows the riddle.
});