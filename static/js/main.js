const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryCards.forEach((card) => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const closeModal = document.getElementById("closeModal");

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    const title = card.querySelector("h3").textContent;
    const category = card.querySelector("p").textContent;

    modalImage.src = image.src;
    modalImage.alt = image.alt;
    modalTitle.textContent = title;
    modalCategory.textContent = category;

    modal.classList.add("show");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

const simulateUploadBtn = document.getElementById("simulateUploadBtn");
const uploadStatus = document.getElementById("uploadStatus");

simulateUploadBtn.addEventListener("click", () => {
  uploadStatus.textContent = "Uploading event images...";
  simulateUploadBtn.disabled = true;
  simulateUploadBtn.textContent = "Processing...";

  setTimeout(() => {
    uploadStatus.textContent = "Sorting photos into categories...";
  }, 1200);

  setTimeout(() => {
    uploadStatus.textContent = "Guests matched. Delivery queue prepared.";
  }, 2400);

  setTimeout(() => {
    uploadStatus.textContent = "Upload complete. Event photos organized successfully.";
    simulateUploadBtn.disabled = false;
    simulateUploadBtn.textContent = "Simulate Upload";
  }, 3600);
});

const sendButtons = document.querySelectorAll(".send-btn");
const emailStatus = document.getElementById("emailStatus");

sendButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const guestName = button.parentElement.querySelector("span").textContent;

    emailStatus.textContent = `Preparing photo delivery for ${guestName}...`;

    setTimeout(() => {
      emailStatus.textContent = `Photo email successfully sent to ${guestName}.`;
    }, 1000);
  });
});

const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const role = document.getElementById("role").value;
  const eventName = document.getElementById("eventName").value.trim();

  formMessage.textContent = `Thanks, ${name}. Your ${role} profile for "${eventName}" has been added to the demo flow.`;

  signupForm.reset();
});