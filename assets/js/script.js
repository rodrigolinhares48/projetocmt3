document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".menu-btn");
  const menu = document.querySelector(".menu");
  if (button && menu) {
    button.addEventListener("click", () => {
      menu.classList.toggle("aberto");
      button.setAttribute("aria-expanded", menu.classList.contains("aberto"));
    });
  }

  const animated = document.querySelectorAll(
    ".slide-from-left, .slide-from-right"
  );
  if (!("IntersectionObserver" in window)) {
    animated.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  animated.forEach((element) => observer.observe(element));

  const countdown = document.querySelector("[data-countdown]");
  if (countdown) {
    const target = new Date(countdown.dataset.countdown).getTime();
    const days = document.querySelector("#count-days");
    const hours = document.querySelector("#count-hours");
    const minutes = document.querySelector("#count-minutes");
    const seconds = document.querySelector("#count-seconds");
    const title = document.querySelector("#count-title");

    let countdownInterval;
    const pad = (number, size = 2) => String(number).padStart(size, "0");
    const updateCountdown = () => {
      const remaining = Math.max(0, target - Date.now());
      const totalSeconds = Math.floor(remaining / 1000);

      days.textContent = pad(Math.floor(totalSeconds / 86400), 3);
      hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
      minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
      seconds.textContent = pad(totalSeconds % 60);

      if (remaining === 0) {
        title.textContent = "O grande dia chegou!";
        window.clearInterval(countdownInterval);
      }
    };

    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
  }
});

document.addEventListener("DOMContentLoaded", () => {
    const metricsSection = document.querySelector("#medalhometro");
const medalElements = document.querySelectorAll("[data-medal-count]");
const medalTotalElement = document.querySelector("#medal-total");

if (metricsSection && medalElements.length && medalTotalElement) {
    const medalValues = Array.from(medalElements).map((element) => {
        return Number(element.dataset.medalCount) || 0;
    });

    // Soma ouro, prata e bronze
    const totalMedals = medalValues.reduce((total, value) => {
        return total + value;
    }, 0);

    const animationDuration = 1800;
    let animationStarted = false;

    const animateNumber = (element, finalValue, duration) => {
        const startTime = performance.now();

        const updateNumber = (currentTime) => {
            const elapsedTime = currentTime - startTime;

            const progress = Math.min(
                elapsedTime / duration,
                1
            );

            // Efeito de desaceleração no final
            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                finalValue * easedProgress
            );

            element.textContent =
                currentValue.toLocaleString("pt-BR");

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent =
                    finalValue.toLocaleString("pt-BR");
            }
        };

        requestAnimationFrame(updateNumber);
    };

    const startMedalAnimation = () => {
        if (animationStarted) {
            return;
        }

        animationStarted = true;

        medalElements.forEach((element, index) => {
            animateNumber(
                element,
                medalValues[index],
                animationDuration
            );
        });

        animateNumber(
            medalTotalElement,
            totalMedals,
            animationDuration
        );
    };

    // Inicia quando o Medalhômetro aparece na tela
    if ("IntersectionObserver" in window) {
        const medalObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        startMedalAnimation();
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.35
            }
        );

        medalObserver.observe(metricsSection);
    } else {
        startMedalAnimation();
    }
}
});