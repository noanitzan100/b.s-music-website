// 1. משתנים לשמירת מספר ההצבעות של כל זמר/ת
let hannahVotes = 0;
let avrilVotes = 0;
let amyVotes = 0;
let badbunnyVotes = 0;
let brunoVotes = 0;
let stevieVotes = 0;

// 2-3. האזנה ללחיצה על כל כפתור, העלאת הניקוד ב-1 ועדכון הטבלה
document.getElementById("btn-hannah").onclick = function() {
    hannahVotes++;
    document.getElementById("score-hannah").innerText = hannahVotes;
};

document.getElementById("btn-avril").onclick = function() {
    avrilVotes++;
    document.getElementById("score-avril").innerText = avrilVotes;
};

document.getElementById("btn-amy").onclick = function() {
    amyVotes++;
    document.getElementById("score-amy").innerText = amyVotes;
};

document.getElementById("btn-badbunny").onclick = function() {
    badbunnyVotes++;
    document.getElementById("score-badbunny").innerText = badbunnyVotes;
};

document.getElementById("btn-bruno").onclick = function() {
    brunoVotes++;
    document.getElementById("score-bruno").innerText = brunoVotes;
};

document.getElementById("btn-stevie").onclick = function() {
    stevieVotes++;
    document.getElementById("score-stevie").innerText = stevieVotes;
};