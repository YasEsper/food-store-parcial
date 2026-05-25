import type { IUser } from "../../../types/IUser";
import type { Rol } from "../../../types/Rol";

const form = document.getElementById(
    "formRegistro"
) as HTMLFormElement;

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const nombre = (
        document.getElementById("nombre") as HTMLInputElement
    ).value;

    const email = (
        document.getElementById("email") as HTMLInputElement
    ).value;

    const password = (
        document.getElementById("password") as HTMLInputElement
    ).value;

    // Obtener usuarios guardados
    const users: IUser[] = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    // Verificar si el email ya existe
    const userExists = users.some(
        (user) => user.email === email
    );

    if (userExists) {

        alert("El usuario ya está registrado");

        return;
    }

    // Nuevo usuario
    const nuevoUsuario: IUser = {
        nombre,
        email,
        password,
        role: "client" as Rol,
        loggedIn: false,
    };

    // Guardar usuario en array
    users.push(nuevoUsuario);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Usuario registrado correctamente");

    window.location.href =
        "../login/login.html";
});


