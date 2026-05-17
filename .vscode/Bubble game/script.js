let timer = 60;
let score = 0;
let hitNumber = 0;

function makeBubble() {

    let clutter = "";

    for (let i = 1; i <= 108; i++) {

        let randomNum = Math.floor(Math.random() * 10);

        clutter += `
        <div class="bubble">
            ${randomNum}
        </div>`;
    }

    document.querySelector("#pbtm").innerHTML = clutter;
}

function runTimer() {

    let timerInterval = setInterval(function () {

        if (timer > 0) {

            timer--;

            document.querySelector(".timer").textContent = timer;

        } else {

            clearInterval(timerInterval);

            document.querySelector("#pbtm").innerHTML = `
            <h1 class="game-over">
                Game Over!
            </h1>`;
        }

    }, 1000);
}

function increaseScore() {

    score += 10;

    document.querySelector(".score").textContent = score;
}

function getNewHit() {

    hitNumber = Math.floor(Math.random() * 10);

    document.querySelector(".hit").textContent = hitNumber;
}

document.querySelector("#pbtm")
    .addEventListener("click", function (details) {

        let clickedNum = Number(details.target.textContent);

        if (clickedNum === hitNumber) {

            increaseScore();

            makeBubble();

            getNewHit();
        }
    });

makeBubble();
runTimer();
getNewHit();