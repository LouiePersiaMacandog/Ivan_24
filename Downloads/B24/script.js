(function () {
    // DOM elements
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const step4 = document.getElementById('step4');
    const startBtn = document.getElementById('startButton');
    const envelopeContainer = document.getElementById('envelopeContainer');
    const unfoldBtn = document.getElementById('unfoldButton');
    const letterContainerDiv = document.getElementById('letterContainer');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const finalGreetingEl = document.getElementById('finalGreeting');

    // helper: switch steps
    function showStep(stepToShow) {
        [step1, step2, step3, step4].forEach(step => {
            step.classList.remove('active');
        });
        stepToShow.classList.add('active');
    }

    // Auto-play music attempt: start music on first user interaction
    let musicStarted = false;
    function startMusic() {
        if (!musicStarted && backgroundMusic) {
            backgroundMusic.play().catch(e => console.log("Audio autoplay blocked, but will play after user gesture."));
            musicStarted = true;
        }
    }

    // Step1 -> Step2
    startBtn.addEventListener('click', () => {
        startMusic();
        showStep(step2);
    });

    // Envelope interaction: open envelope then go to step3 after flap open + delay
    let envelopeOpened = false;
    envelopeContainer.addEventListener('click', () => {
        if (!envelopeOpened) {
            envelopeContainer.classList.add('open');
            envelopeOpened = true;
            // after flap animation, show letter with slight delay
            setTimeout(() => {
                showStep(step3);
                // Trigger letter entrance animation
                setTimeout(() => {
                    letterContainerDiv.classList.add('show');
                }, 100);
            }, 600);
        }
    });

    // Step3 "May 24" -> Step4 Celebration + Balloons/Confetti/Fireworks + Typewriter effect
    unfoldBtn.addEventListener('click', () => {
        showStep(step4);
        startMusic();
        // Launch party effects
        launchBalloons();
        launchConfettiCannon();
        launchFireworks();

        // Typewriter effect for "Happy Birthday,"
        const text = "Happy Birthday,";
        let index = 0;
        finalGreetingEl.textContent = "";
        finalGreetingEl.style.borderRight = "3px solid var(--accent-yellow)";
        finalGreetingEl.style.whiteSpace = "nowrap";

        function typeNext() {
            if (index < text.length) {
                finalGreetingEl.textContent += text.charAt(index);
                index++;
                setTimeout(typeNext, 120);
            } else {
                finalGreetingEl.classList.add('typed');
                finalGreetingEl.style.borderRight = "3px solid transparent";
            }
        }
        typeNext();

        // Add wish effect on candle click
        const candleDiv = document.getElementById('candle');
        if (candleDiv) {
            candleDiv.addEventListener('click', () => {
                const flameEl = document.getElementById('candleFlame');
                if (flameEl && flameEl.style.opacity !== '0') {
                    flameEl.style.transition = 'opacity 0.2s, transform 0.2s';
                    flameEl.style.opacity = '0';
                    flameEl.style.transform = 'scale(0)';
                    // create wish message
                    const wishMsg = document.createElement('div');
                    wishMsg.innerText = '✨ Wish granted! ✨';
                    wishMsg.style.position = 'absolute';
                    wishMsg.style.bottom = '60%';
                    wishMsg.style.left = '50%';
                    wishMsg.style.transform = 'translateX(-50%)';
                    wishMsg.style.backgroundColor = '#ffd966';
                    wishMsg.style.color = '#333';
                    wishMsg.style.padding = '5px 12px';
                    wishMsg.style.borderRadius = '30px';
                    wishMsg.style.fontWeight = 'bold';
                    wishMsg.style.fontSize = '0.9rem';
                    wishMsg.style.zIndex = '20';
                    wishMsg.style.whiteSpace = 'nowrap';
                    document.querySelector('.celebration-card').appendChild(wishMsg);
                    setTimeout(() => wishMsg.remove(), 2000);
                }
            });
        }
    });

    // --- Animation Effects: Balloons, Confetti, Fireworks ---
    function launchBalloons() {
        const balloonsContainer = document.getElementById('balloonsContainer');
        const colors = ['#e94560', '#f0e68c', '#6a89cc', '#f8c291', '#78e08f', '#f6b93b', '#e77f67'];
        for (let i = 0; i < 24; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.backgroundColor = randomColor;
            balloon.style.left = Math.random() * 90 + '%';
            balloon.style.animationDelay = Math.random() * 5 + 's';
            balloon.style.animationDuration = 8 + Math.random() * 6 + 's';
            balloonsContainer.appendChild(balloon);
            // remove after animation to prevent memory pileup
            balloon.addEventListener('animationend', () => balloon.remove());
        }
    }

    function launchConfettiCannon() {
        const confettiContainer = document.getElementById('confettiContainer');
        const colorsConfetti = ['#e94560', '#f0e68c', '#4ecdc4', '#ff6b6b', '#ffe66d', '#b5e7a0', '#ff9f1c'];
        for (let i = 0; i < 180; i++) {
            const conf = document.createElement('div');
            conf.classList.add('confetti');
            conf.style.backgroundColor = colorsConfetti[Math.floor(Math.random() * colorsConfetti.length)];
            conf.style.left = Math.random() * 100 + '%';
            conf.style.width = 6 + Math.random() * 10 + 'px';
            conf.style.height = 8 + Math.random() * 12 + 'px';
            conf.style.animationDelay = Math.random() * 1.5 + 's';
            conf.style.animationDuration = 2 + Math.random() * 2 + 's';
            confettiContainer.appendChild(conf);
            conf.addEventListener('animationend', () => conf.remove());
        }
    }

    function launchFireworks() {
        const fireworksContainer = document.getElementById('fireworksContainer');
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.classList.add('firework');
                firework.style.left = Math.random() * 100 + '%';
                firework.style.bottom = '0px';
                firework.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 65%)`;
                fireworksContainer.appendChild(firework);
                firework.addEventListener('animationend', () => firework.remove());
            }, i * 300);
        }
        // repeated bursts
        setInterval(() => {
            if (step4.classList.contains('active')) {
                const extraFire = document.createElement('div');
                extraFire.classList.add('firework');
                extraFire.style.left = Math.random() * 100 + '%';
                extraFire.style.bottom = '0px';
                extraFire.style.backgroundColor = `hsl(${Math.random() * 360}, 90%, 60%)`;
                fireworksContainer.appendChild(extraFire);
                setTimeout(() => extraFire.remove(), 4500);
            }
        }, 3500);
    }

    // Console info for picture customization
    console.log("🎉 Birthday Page Ready! To change picture, update the 'src' attribute of <img id='birthdayImg'> inside the letter. Find the .birthday-photo img element in step3.");
})();