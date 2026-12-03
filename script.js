
const SUPABASE_URL = "https://jcllrlibyzsajldeqfvs.supabase.co";

const SUPABASE_KEY = "https://jcllrlibyzsajldeqfvs.supabase.co";

const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  statusText.textContent = "Mengirim pesan...";

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/messages`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${SUPABASE_KEY}`,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message
        })
      }
    );

    if (!response.ok) {
      throw new Error("Gagal mengirim pesan");
    }

    statusText.textContent = "Pesan berhasil dikirim!";
    form.reset();

  } catch (error) {
    statusText.textContent =
      "Pesan gagal dikirim. Periksa koneksi dan konfigurasi.";
    console.error(error);
  }
});
