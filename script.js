let currentCat = null;   
let hunger = 50, closeness = 0, cleanliness = 100, coins = 0;
let feedCount = 0, playCount = 0;
let needsToilet = false; // 화장실 신호 플래그

const catTypes = {
    'orange': { emoji: "🐈", hungryEmoji: "😿", dirtyEmoji: "🤢", toiletEmoji: "😫" },
    'black': { emoji: "🐈‍⬛", hungryEmoji: "😾", dirtyEmoji: "🤢", toiletEmoji: "😫" },
    'calico': { emoji: "🐱", hungryEmoji: "🙀", dirtyEmoji: "🤢", toiletEmoji: "😫" }
};

function changeTab(tabName) {
    if (!currentCat) { alert("먼저 입양을 해주세요!"); return; }
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById(`${tabName}-tab`).classList.remove('hidden');
}

function selectCat(catId) {
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
    const e = window.event || arguments.callee.caller.arguments[0];
    e.currentTarget.classList.add('selected');
    currentCat = catTypes[catId];
    currentCat.id = catId;
}

function adoptCat() {
    const name = document.getElementById('cat-name-input').value.trim();
    if (!currentCat || !name) { alert("고양이와 이름을 모두 정해주세요!"); return; }
    currentCat.givenName = name;
    document.getElementById('cat-status-title').innerText = `${name}의 집`;
    document.getElementById('adoption-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    updateUI();
    startGameClock();
}

function startGameClock() {
    setInterval(() => {
        hunger = Math.min(100, hunger + 5);
        cleanliness = Math.max(0, cleanliness - 2);
        closeness = Math.max(0, closeness - 1);

        // 화장실 시스템: 3초마다 0.5% 확률로 신호 발생 (평균 10분당 1번꼴)
        if (!needsToilet && Math.random() < 0.005) {
            needsToilet = true;
        }
        updateUI();
    }, 3000);
}

// 상호작용
function feed() {
    if (hunger > 0) {
        hunger = Math.max(0, hunger - 15); closeness = Math.min(100, closeness + 2);
        feedCount++;
        if (feedCount % 5 === 0) { coins += 10; alert("보너스 10코인 획득!"); }
        updateUI();
    }
}

function playWithCat() {
    if (closeness < 100) {
        closeness = Math.min(100, closeness + 10); hunger = Math.min(100, hunger + 5);
        cleanliness = Math.max(0, cleanliness - 5);
        playCount++;
        if (playCount % 10 === 0) { coins += 10; alert("보너스 10코인 획득!"); }
        updateUI();
    }
}

function bathCat() {
    if (cleanliness < 100) {
        cleanliness = 100; closeness = Math.min(100, closeness + 5);
        coins += 10; alert("목욕 보상 10코인!");
        updateUI();
    }
}

// 화장실 가기
function goToToilet() {
    if (needsToilet) {
        needsToilet = false;
        coins += 10;
        alert("시원해졌나봐요! 10코인을 얻었습니다.");
        updateUI();
    } else {
        alert("아직은 화장실에 가고 싶지 않대요.");
    }
}

// 외출 시스템
function moveLocation(loc) {
    const text = document.getElementById('explore-location-text');
    const desc = document.getElementById('location-desc');
    if (loc === 'home') {
        text.innerText = "현재 장소: 🏠 우리 집";
        desc.innerText = "가장 안락한 우리 집입니다.";
    } else if (loc === 'hospital') {
        text.innerText = "현재 장소: 🏥 병원";
        desc.innerText = "청결도가 조금 회복됩니다. (목욕보단 약함)";
        cleanliness = Math.min(100, cleanliness + 10);
    } else if (loc === 'park') {
        text.innerText = "현재 장소: 🌲 공원";
        desc.innerText = "기분이 좋아져 친밀도가 조금 상승합니다!";
        closeness = Math.min(100, closeness + 10);
    }
    updateUI();
}

// 상점 아이템 구매
function buyItem(category, name, price) {
    if (coins >= price) {
        coins -= price;
        alert(`${name} 구매 완료!`);
        if (category === 'food') hunger = Math.max(0, hunger - 30);
        if (category === 'health') cleanliness = Math.min(100, cleanliness + 30);
        if (category === 'toy') closeness = Math.min(100, closeness + 20);
        updateUI();
    } else {
        alert("코인이 부족합니다!");
    }
}

function updateUI() {
    document.getElementById('hunger').innerText = hunger;
    document.getElementById('cleanliness').innerText = cleanliness;
    document.getElementById('closeness').innerText = closeness;
    document.getElementById('shop-coin').innerText = `💰 ${coins}`;
    document.getElementById('stat-feed').innerText = feedCount;
    document.getElementById('stat-play').innerText = playCount;

    const display = document.getElementById('cat-display');
    const bathDisplay = document.getElementById('bath-cat-display');
    const bubble = document.getElementById('status-bubble');

    let currentEmoji = currentCat.emoji;
    if (needsToilet) {
        currentEmoji = currentCat.toiletEmoji;
        bubble.classList.remove('hidden');
    } else {
        bubble.classList.add('hidden');
        if (hunger >= 80) currentEmoji = currentCat.hungryEmoji;
        else if (cleanliness <= 30) currentEmoji = currentCat.dirtyEmoji;
    }

    display.innerText = currentEmoji;
    bathDisplay.innerText = currentEmoji;
}