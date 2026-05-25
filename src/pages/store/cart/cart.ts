import type { CartItem } from "../../../types/product";

const cartContainer = document.querySelector<HTMLDivElement>(
    "#cartContainer"
);

const cartTotal = document.querySelector<HTMLHeadingElement>(
    "#cartTotal"
);

const cart: CartItem[] = JSON.parse(
    localStorage.getItem("cart") || "[]"
);

const removeFromCart = (productId: number): void => {

    const updatedCart = cart.filter(
        (item) => item.producto.id !== productId
    );

    localStorage.setItem(
        "cart",
        JSON.stringify(updatedCart)
    );

    location.reload();
};

const addRemoveEvents = (): void => {

    const removeButtons = document.querySelectorAll<HTMLButtonElement>(
        "[data-id]"
    );

    removeButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const productId = Number(button.dataset.id);

            removeFromCart(productId);
        });
    });
};

const renderCart = (): void => {

    if (!cartContainer || !cartTotal) return;

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>El carrito está vacío.</p>";
        cartTotal.innerHTML = "Total: $ 0";
        return;
    }

    cart.forEach((item) => {

        total += item.producto.precio * item.cantidad;

        cartContainer.innerHTML += `
            <div>
                <img 
                    src="${item.producto.imagen}" 
                    alt="${item.producto.nombre}"
                    width="200"
                >

                <h3>${item.producto.nombre}</h3>

                <p>Precio: $ ${item.producto.precio}</p>

                <p>Cantidad: ${item.cantidad}</p>

                <p>
                    Subtotal: 
                    $ ${item.producto.precio * item.cantidad}
                </p>

                <button data-id="${item.producto.id}">
                    Eliminar
                </button>
            </div>
        `;
    });

    cartTotal.innerHTML = `
        Total: $ ${total}
    `;

    addRemoveEvents();
};

renderCart();