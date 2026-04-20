const { createApp } = Vue;

createApp({
data() {
    return {
    quotes: [
        { value: "Ahí está el detalle, que no es ni lo uno ni lo otro, sino todo lo contrario." },
        { value: "El humor también puede hacer pensar." },
        { value: "No se trata de hablar mucho, sino de decir algo que valga la pena." },
        { value: "La vida es mejor cuando se enfrenta con inteligencia y una sonrisa." },
        { value: "A veces parece que digo mucho, pero cada quien entiende lo que necesita." }
    ]
    };
}
}).mount("#app");