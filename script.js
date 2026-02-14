function plantGarden() {
    const numberOfStems = 25;

    for (let i = 0; i < numberOfStems; i++) {
        const stem = document.createElement('div');
        stem.className = 'stem';

        const ball = document.createElement('div');
        ball.className = 'yellow-ball';

        const petalContainer = document.createElement('div');
        petalContainer.className = 'petal-container';
        petalContainer.style.position = 'fixed';
        petalContainer.style.display = 'flex';
        petalContainer.style.justifyContent = 'center';
        petalContainer.style.alignItems = 'center';
        petalContainer.style.pointerEvents = 'none';

        const isRightCurve = Math.random() > 0.5;
        if (isRightCurve) {
            stem.classList.add('curve-right');
        }

        const randomLeft = Math.random() * 100;
        const randomWidth = 20 + Math.random() * 80;
        const randomHeight = 50 + Math.random() * 670;
        const randomDelay = Math.random() * 2;

        stem.style.left = randomLeft + 'vw';
        stem.style.width = randomWidth + 'px';
        stem.style.height = randomHeight + 'px';
        stem.style.animationDelay = randomDelay + 's';

        const finalBottom = (randomHeight - 2) + 'px';
        let finalLeft;

        if (isRightCurve) {
            finalLeft = randomLeft + 'vw';
        } else {
            finalLeft = `calc(${randomLeft}vw + ${randomWidth}px)`;
        }

        ball.style.bottom = finalBottom;
        ball.style.left = finalLeft;
        petalContainer.style.bottom = finalBottom;
        petalContainer.style.left = finalLeft;
        
        const flowerScale = 0.8 + Math.random() * 1.0;
 
        ball.style.setProperty('--size', flowerScale);
        petalContainer.style.setProperty('--size', flowerScale);
        
        
        ball.style.animationDelay = (randomDelay + 4.5) + 's';
        petalContainer.style.animationDelay = (randomDelay + 4.5) + 's';

        const colors = ['#ffcdd2', '#e57373', '#81d4fa', '#e1bee7'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        for (let j = 0; j < 5; j++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.style.backgroundColor = randomColor;
            
            const rotation = j * 72;
            petal.style.setProperty('--rotation', `${rotation}deg`);
            //petals grow slightly after the ball starts popping
            petal.style.animationDelay = (randomDelay + 4.7) + 's';
            
            petalContainer.appendChild(petal);
        }

        document.body.appendChild(stem);
        document.body.appendChild(petalContainer);
        document.body.appendChild(ball);
    }
}

plantGarden();

let noClickCount = 0;
function moveNo() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    
    noClickCount++;

    // FAIL-SAFE: Move the button out of the card and onto the body 
    // This stops the card from hiding it or affecting its position
    if (noBtn.parentElement.id !== 'body') {
        document.body.appendChild(noBtn);
    }

    noBtn.style.position = 'fixed'; 
    noBtn.style.zIndex = '9999'; // Force it to the absolute front

    // Calculate safe boundaries
    const padding = 20; 
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;
    
    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Scaling logic (Slower growth for Yes)
    const noScale = Math.max(0.1, 1 - (noClickCount * 0.05));
    const yesScale = 1 + (noClickCount * 0.1); 
    
    noBtn.style.transform = `scale(${noScale})`;
    yesBtn.style.transform = `scale(${yesScale})`;
}

function startFireworks() {
    const card = document.getElementById('valentineCard');
    const noBtn = document.getElementById('noBtn');

    card.style.display = 'none';
    noBtn.style.display = 'none';
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 100);
    }
}


function createFirework() {
    const firework = document.createElement('div');
    
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const color = `hsl(${Math.random() * 360}, 100%, 50%)`;

    firework.style.left = x + 'px';
    firework.style.top = y + 'px';
    firework.style.backgroundColor = color;
    firework.style.position = 'fixed';
    firework.style.width = '6px';
    firework.style.height = '6px';
    firework.style.borderRadius = '50%';
    firework.style.zIndex = '1000';
    firework.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
    
    document.body.appendChild(firework);

    firework.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(25)', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    }).onfinish = () => firework.remove();
}