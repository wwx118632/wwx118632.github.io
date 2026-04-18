const loveDate = new Date("2026-01-05T22:34:00");

function countTime() {
    const now = new Date();
    const diff = now - loveDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById("days").innerText = days + " 天 " + hours + " 时 " + minutes + " 分 " + seconds + " 秒";
}

countTime();
setInterval(countTime, 1000);