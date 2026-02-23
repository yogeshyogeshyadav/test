$(document).ready(function () {
  $("[data-youtube], [data-vbg]").youtube_background();
  const faqItems = document.querySelectorAll(".accordion-item");

});




// // acccordion start
(function Accordion() {
  const triggers = document.querySelectorAll('[data-toggle="collapse"]');
  const activeByParent = new Map();
  triggers.forEach(trigger => {
    const targetSel = trigger.dataset.target;
    const content = document.querySelector(targetSel);
    if (!content) return;
    trigger.collapseTarget = content;
    const parentSel = content.dataset.parent || null;
    if (content.classList.contains("is-active")) {
      if (parentSel) activeByParent.set(parentSel, trigger);
    }
    trigger.addEventListener("click", e => {
      e.preventDefault();
      toggle(trigger);
    });
    content.addEventListener("transitionend", e => {
      if (e.propertyName === "height" && content.classList.contains("is-active")) {
        content.style.height = "auto";
      }
    });
  });
  function toggle(trigger) {
    const content = trigger.collapseTarget;
    const parentSel = content.dataset.parent || null;
    if (content.classList.contains("is-active")) {
      close(trigger);
      if (parentSel && activeByParent.get(parentSel) === trigger) {
        activeByParent.delete(parentSel);
      }
      return;
    }
    if (parentSel) {
      const activeToggle = activeByParent.get(parentSel);
      if (activeToggle && activeToggle !== trigger) close(activeToggle);
      activeByParent.set(parentSel, trigger);
    }
    open(trigger);
  }
  function close(trigger) {
    const content = trigger.collapseTarget;
    content.style.height = content.scrollHeight + "px";
    requestAnimationFrame(() => {
      content.style.height = "0px";
      content.classList.remove("is-active");
    });
    trigger.classList.remove("is-active");
  }
  function open(trigger) {
    const content = trigger.collapseTarget;
    content.style.height = "0px";
    content.classList.add("is-active");
    trigger.classList.add("is-active");
    requestAnimationFrame(() => {
      content.style.height = content.scrollHeight + "px";
    });
  }
})();


MotionFlow.init({

  // Scroll animations
  animation: {
    duration: 600,
    distance: 100,
    once: true
  },

  // Parallax
  parallax: {
    speed: 1
  },

  // Text Effects
  text: {
    loop: {
      animation: "fade-up",          
    }
  },

  // Counters
  count: {
    duration: 1200
  },

  // Tickers
  ticker: {
    speed: 80
  }

});