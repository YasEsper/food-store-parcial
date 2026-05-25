import { PRODUCTS, CATEGORIAS } from "../../../data/data";
import type { Product, CartItem } from "../../../types/product";

const productsContainer = document.querySelector<HTMLDivElement>(
    "#productsContainer"
);

const categoriesContainer = document.querySelector<HTMLDivElement>(
    "#categoriesContainer"
);

const searchInput = document.querySelector<HTMLInputElement>(
    "#searchInput"
);

const addToCart = (productId: number): void => {
    const product = PRODUCTS.find(
        (product) => product.id === productId
    );

    if (!product) return;

    const cart: CartItem[] = JSON.parse(
        localStorage.getItem("cart") || "[]"
    );

    const productInCart = cart.find(
        (item) => item.producto.id === productId
    );

    if (productInCart) {
        productInCart.cantidad += 1;
    } else {
        cart.push({
            producto: product,
            cantidad: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Producto agregado al carrito");
};

const addCartEvents = (): void => {
    const addButtons = document.querySelectorAll<HTMLButtonElement>("[data-id]");

    addButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const productId = Number(button.dataset.id);
            addToCart(productId);
        });
    });
};

const renderProducts = (products: Product[]): void => {
    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    products.forEach((product) => {
        productsContainer.innerHTML += `
            <div>
                <img 
                    src="${product.imagen}" 
                    alt="${product.nombre}"
                    width="200"
                >

                <h3>${product.nombre}</h3>

                <p>$ ${product.precio}</p>

                <button data-id="${product.id}">
                    Agregar al carrito
                </button>
            </div>
        `;
    });

    addCartEvents();
};

const renderCategories = (): void => {
    if (!categoriesContainer) return;

    categoriesContainer.innerHTML = `
        <button data-category="Todos">
            Todos
        </button>
    `;

    CATEGORIAS.forEach((categoria) => {
        categoriesContainer.innerHTML += `
            <button data-category="${categoria.nombre}">
                ${categoria.nombre}
            </button>
        `;
    });
};

const addCategoryEvents = (): void => {
    const categoryButtons = document.querySelectorAll<HTMLButtonElement>(
        "[data-category]"
    );

    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;

            if (category === "Todos") {
                renderProducts(PRODUCTS);
                return;
            }

            const filteredProducts = PRODUCTS.filter(
                (product) => product.categoria === category
            );

            renderProducts(filteredProducts);
        });
    });
};

const addSearchEvent = (): void => {
    if (!searchInput) return;

    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase();

        const filteredProducts = PRODUCTS.filter((product) =>
            product.nombre.toLowerCase().includes(searchText)
        );

        renderProducts(filteredProducts);
    });
};

renderProducts(PRODUCTS);
renderCategories();
addCategoryEvents();
addSearchEvent();
