import type { IUser } from "../../../types/IUser";
import { navigate } from "../../../utils/navigate";

const form = document.getElementById("form") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;

form.addEventListener("submit", (e: SubmitEvent) => {
    e.preventDefault();

    const valueEmail = inputEmail.value;
    const valuePassword = inputPassword.value;

    const users: IUser[] = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const usuarioEncontrado = users.find(
        (user) =>
            user.email === valueEmail &&
            user.password === valuePassword
    );

    if (!usuarioEncontrado) {
        alert("Email o contraseña incorrectos");
        return;
    }

    usuarioEncontrado.loggedIn = true;

    localStorage.setItem(
        "userData",
        JSON.stringify(usuarioEncontrado)
    );

    if (usuarioEncontrado.role === "admin") {
        navigate("/src/pages/admin/home/home.html");
    } else {
        navigate("/src/pages/client/home/home.html");
    }
});
