document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("certForm");
  const preview = document.getElementById("preview");
  const status = document.getElementById("status");
  const downloadBtn = document.getElementById("downloadBtn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "⏳ Generating certificate...";
    downloadBtn.classList.add("disabled");

    const data = {
      name: document.getElementById("name").value,
      event: document.getElementById("event").value,
      date: document.getElementById("date").value,
    };

    try {
      const res = await fetch("/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        const imgSrc = "data:image/png;base64," + json.image;
        preview.innerHTML = `<img src="${imgSrc}" alt="Certificate Preview" />`;
        downloadBtn.href = imgSrc;
        downloadBtn.classList.remove("disabled");
        status.textContent = "✅ Certificate generated successfully!";
      } else {
        status.textContent = "⚠️ Error: " + json.error;
      }
    } catch (err) {
      status.textContent = "❌ Failed to connect to server.";
      console.error(err);
    }
  });
});
