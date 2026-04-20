const prizes = [
    { name: 'bath 物品', emoji: '🛁', tag: 'bath' },
    { name: 'drinks 饮品', emoji: '🥤', tag: 'drinks' },
    { name: 'game 手柄', emoji: '🎮', tag: 'game' },
    { name: 'fruit 水果', emoji: '🍎', tag: 'fruit' },
    { name: 'game 游戏机', emoji: '🎰', tag: 'game' },
    { name: 'snacks 零食', emoji: '🍿', tag: 'snacks' },
    { name: 'toys 玩具', emoji: '🧸', tag: 'toys' },
    { name: 'books 书籍', emoji: '📚', tag: 'books' }
];

function initPrizes() {
    const grid = document.querySelector('.prizes-grid');
    grid.innerHTML = '';
    
    prizes.forEach(prize => {
        const item = document.createElement('div');
        item.className = 'prize-item';
        item.innerHTML = `
            <span class="prize-tag">${prize.tag}</span>
            <div class="prize-image">${prize.emoji}</div>
        `;
        grid.appendChild(item);
    });
}

function draw() {
    const button = document.querySelector('.draw-button');
    button.disabled = true;
    button.textContent = '抽奖中...';
    
    createConfetti();
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * prizes.length);
        document.getElementById('resultPrize').textContent = 
            '你抽中了：' + prizes[randomIndex].name;
        document.getElementById('resultModal').style.display = 'flex';
        
        button.disabled = false;
        button.textContent = '开始抽奖！';
    }, 1500);
}

function closeModal() {
    document.getElementById('resultModal').style.display = 'none';
}

function createConfetti() {
    const colors = ['#2196f3', '#e91e63', '#4caf50', '#ffeb3b', '#ff9800'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(confetti);
            
            const duration = 2000 + Math.random() * 2000;
            const xOffset = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                { 
                    transform: `translateY(0) translateX(0) rotate(0deg)`,
                    opacity: 1 
                },
                { 
                    transform: `translateY(100vh) translateX(${xOffset}px) rotate(720deg)`,
                    opacity: 0 
                }
            ], {
                duration: duration,
                easing: 'ease-out'
            });
            
            setTimeout(() => confetti.remove(), duration);
        }, i * 20);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initPrizes();
    
    document.querySelector('.draw-button').addEventListener('click', draw);
    document.querySelector('.close-button').addEventListener('click', closeModal);
    
    document.getElementById('resultModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    });
});
