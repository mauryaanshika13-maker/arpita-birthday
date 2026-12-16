
const envelope = document.getElementById("envelope");
const envelopeBtn = document.getElementById("envelopeBtn");
const letterMessage = document.getElementById("letterMessage");

envelopeBtn.addEventListener("click", () => {
  envelope.classList.toggle("open");

  const isOpen = envelope.classList.contains("open");

  letterMessage.style.display = isOpen ? "block" : "none";
  envelopeBtn.textContent = isOpen
    ? "Close the letter 💌"
    : "Open the letter 💗";
});

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "⏸ Pause birthday music";
    } catch (error) {
      alert("Please check that your music file is in the music folder and named birthday-song.mp3.");
    }
  } else {
    music.pause();
    musicBtn.textContent = "▶ Play birthday music";
  }
});

// Birthday Music Player
const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

if (birthdayMusic && musicButton) {
    musicButton.addEventListener("click", async () => {
        try {
            if (birthdayMusic.paused) {
                await birthdayMusic.play();
                musicButton.textContent = "⏸ Pause Music";
            } else {
                birthdayMusic.pause();
                musicButton.textContent = "🎵 Play Birthday Music";
            }
        } catch (error) {
            console.error("Music error:", error);
            alert("Music could not start. Please check the browser console.");
        }
    });

    birthdayMusic.addEventListener("ended", () => {
        musicButton.textContent = "🎵 Play Birthday Music";
    });
}

// Birthday Cake Candle Animation

const blowButton = document.getElementById("blowButton");
const wishMessage = document.getElementById("wishMessage");

if (blowButton && wishMessage) {
    blowButton.addEventListener("click", function () {
        const flames = document.querySelectorAll(".flame");

        flames.forEach(function (flame) {
            flame.style.animation = "none";
            flame.style.opacity = "0";
            flame.style.visibility = "hidden";
        });

        blowButton.textContent = "💖 Wish Made!";
        wishMessage.textContent =
            "Happy Birthday, Princess Arpita! May all your dreams come true! ✨";

        blowButton.disabled = true;
    });
}
