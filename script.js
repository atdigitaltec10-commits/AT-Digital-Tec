/* AT Digital website interactions */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const enquiryForm = document.getElementById("enquiry-form");
  const formStatus = document.getElementById("form-status");
  const yearElement = document.getElementById("year");

  // Keep the copyright year current.
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Mobile navigation.
  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      navigation.classList.toggle("is-open", !isOpen);
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });

    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Send enquiries automatically to your email via Web3Forms.
  if (enquiryForm) {
    const submitButton = enquiryForm.querySelector(".submit-button");

    enquiryForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      const data = new FormData(enquiryForm);
      data.append("access_key", "5b5d1e2b-18aa-4693-a4b5-d938fae8d8b7");
      data.append("subject", `AT Digital enquiry - ${data.get("service") || "General enquiry"}`);

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: data
        });
        const result = await response.json();

        if (result.success) {
          enquiryForm.reset();
          if (submitButton) submitButton.textContent = "Enquiry Sent ✓";
          if (formStatus) {
            formStatus.textContent = "Thank you! Your enquiry has been sent to AT Digital.";
          }
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (error) {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Submit Enquiry <span>&rarr;</span>';
        }
        if (formStatus) {
          formStatus.textContent = "Something went wrong sending your enquiry. Please try again or email us directly.";
        }
      }
    });
  }
});