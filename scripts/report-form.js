const reportForm = document.querySelector("#report-form");
const reportError = document.querySelector("#report-error");
const reportStorageKey = "taltech-found-items";

function showReportError(message) {
  reportError.textContent = message;
  reportError.hidden = false;
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("The selected photo could not be read."));
      }
    });
    reader.addEventListener("error", () => reject(new Error("The selected photo could not be read.")));
    reader.readAsDataURL(file);
  });
}

if (reportForm && reportError) {
  reportForm.addEventListener("input", () => {
    reportError.hidden = true;
  });

  reportForm.addEventListener("change", () => {
    reportError.hidden = true;
  });

  reportForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    reportError.hidden = true;

    const phone = reportForm.elements.finderPhone.value.trim();
    const normalizedPhone = phone.replace(/[\s()-]/g, "");
    if (!/^\+?\d{7,15}$/.test(normalizedPhone)) {
      showReportError("Enter a valid phone number.");
      reportForm.elements.finderPhone.focus();
      return;
    }

    if (!reportForm.checkValidity()) {
      showReportError("Please complete all required fields before submitting.");
      reportForm.reportValidity();
      return;
    }

    if (!reportForm.elements.itemName.value.trim()) {
      showReportError("Enter an item name before submitting.");
      reportForm.elements.itemName.focus();
      return;
    }

    if (!reportForm.elements.finderName.value.trim()) {
      showReportError("Enter your full name before submitting.");
      return;
    }

    const photoFile = reportForm.elements.photo.files[0];
    if (photoFile && !photoFile.type.startsWith("image/")) {
      showReportError("Please choose an image file for the photo.");
      return;
    }

    let photo;
    if (photoFile) {
      try {
        photo = await readImageAsDataUrl(photoFile);
      } catch (error) {
        showReportError("The photo could not be read. Please choose another image.");
        return;
      }
    }

    const savedItem = {
      name: reportForm.elements.itemName.value.trim(),
      category: reportForm.elements.category.value,
      location: reportForm.elements.location.value
    };
    if (photo) {
      savedItem.photo = photo;
    }

    try {
      const savedItems = JSON.parse(localStorage.getItem(reportStorageKey) || "[]");
      if (!Array.isArray(savedItems)) {
        showReportError("Your saved item list could not be read. Please contact the site administrator.");
        return;
      }

      const currentItems = savedItems
        .filter((item) => item
          && typeof item.name === "string"
          && typeof item.category === "string"
          && typeof item.location === "string")
        .map((item) => {
          const record = {
            name: item.name,
            category: item.category,
            location: item.location
          };
          if (typeof item.photo === "string" && item.photo.startsWith("data:image/")) {
            record.photo = item.photo;
          }
          return record;
        });

      localStorage.setItem(reportStorageKey, JSON.stringify([...currentItems, savedItem]));
    } catch (error) {
      showReportError("This browser could not save the item locally. Check its storage settings and try again.");
      return;
    }

    window.location.assign("pick.html");
  });
}
