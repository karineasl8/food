"use strict";

window.addEventListener("DOMContentLoaded", function () {
  const tabHeadersParent = document.querySelector(".tabheader__items");
  const tabHeaders = tabHeadersParent.querySelectorAll(".tabheader__item");
  const tabContents = document.querySelectorAll(".tabcontent");

  //  function for hide active class
  function hidesTabContent() {
    for (let i = 0; i < tabContents.length; i++) {
      tabContents[i].style.display = "none";
      tabHeaders[i].classList.remove("tabheader__item_active");
    }
  }

  //function for show active class
  function showTabContent(i = 0) {
    tabContents[i].style.display = "block";
    tabHeaders[i].classList.add("tabheader__item_active");
  }

  hidesTabContent();
  showTabContent();

  //event deligation
  tabHeadersParent.addEventListener("click", (e) => {
    if (e.target && e.target.matches(".tabheader__item")) {
      for (let i = 0; i < tabContents.length; i++) {
        if (e.target == tabHeaders[i]) {
          hidesTabContent();
          showTabContent(i);
        }
      }
    }
  });
  const endTime = "2025-12-31 23:59:59";

  function getTimeRemaining(endTime) {
    const total = Date.parse(endTime) - Date.parse(new Date());
    let days, hours, minutes, seconds;

    if (total <= 0) {
      days = 0;
      hours = 0;
      minutes = 0;
      seconds = 0;
    } else {
      days = Math.floor(total / (1000 * 60 * 60 * 24));
      hours = Math.floor((total / (1000 * 60 * 60)) % 24);
      minutes = Math.floor((total / 1000 / 60) % 60);
      seconds = Math.floor((total / 1000) % 60);
    }

    return { total, days, hours, minutes, seconds };
  }

  function setZero(n) {
    return n >= 0 && n < 9 ? `0${n}` : n;
  }

  function setClock(selector, endTime) {
    const timer = document.querySelector(selector);
    const daysElem = timer.querySelector("#days");
    const hoursElem = timer.querySelector("#hours");
    const minutesElem = timer.querySelector("#minutes");
    const secondsElem = timer.querySelector("#seconds");

    const timeInterval = setInterval(updateClock, 1000);

    updateClock();

    function updateClock() {
      const { total, days, hours, minutes, seconds } =
        getTimeRemaining(endTime);

      daysElem.textContent = setZero(days);
      hoursElem.textContent = setZero(hours);
      minutesElem.textContent = setZero(minutes);
      secondsElem.textContent = setZero(seconds);

      if (total <= 0) {
        clearInterval(timeInterval);
      }
    }
  }

  setClock(".timer", endTime);
});
