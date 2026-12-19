const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const messageBox = document.getElementById("messageBox");
const submitBtn = document.getElementById("submitBtn");

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `alert ${type}`;
}

forgotPasswordForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
        showMessage("Las contraseñas no coinciden.", "error");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Procesando...";

    try {
        // 1. Verificar si existe un usuario con ese correo en DummyJSON
        const searchParams = new URLSearchParams({
            key: "email",
            value: email
        });
        const findResponse = await fetch(`https://dummyjson.com/users/filter?${searchParams.toString()}`);

        if (!findResponse.ok) {
            throw new Error(`Error al consultar el usuario (HTTP ${findResponse.status})`);
        }

        const findData = await findResponse.json();

        if (!findData.users || findData.users.length === 0) {
            showMessage("No se encontró ninguna cuenta registrada con ese correo.", "error");
            return;
        }

        const user = findData.users[0];

        // 2. Simular actualización de contraseña con PATCH en DummyJSON
        const updateResponse = await fetch(`https://dummyjson.com/users/${user.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: newPassword })
        });

        if (!updateResponse.ok) {
            throw new Error(`No se pudo actualizar la contraseña (HTTP ${updateResponse.status})`);
        }

        const updatedUser = await updateResponse.json();
        showMessage(
            `Contraseña restablecida correctamente para ${updatedUser.firstName} ${updatedUser.lastName} (@${updatedUser.username}).`,
            "success"
        );
        forgotPasswordForm.reset();
    } catch (error) {
        showMessage(`Ocurrió un error: ${error.message}`, "error");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Restablecer contraseña";
    }
});
