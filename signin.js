const signinForm = document.getElementById("signinForm");
const messageBox = document.getElementById("messageBox");
const submitBtn = document.getElementById("submitBtn");

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `alert ${type}`;
}

signinForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    submitBtn.disabled = true;
    submitBtn.textContent = "Verificando...";

    try {
        const response = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Credenciales inválidas");
        }

        showMessage(`¡Bienvenido, ${data.firstName} ${data.lastName}! (@${data.username})`, "success");
    } catch (error) {
        showMessage(`Error: ${error.message}`, "error");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Ingresar";
    }
});
