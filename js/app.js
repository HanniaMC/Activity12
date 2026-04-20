const { createApp } = Vue;

const app = createApp({
data() {
return {
    quotes: [
    {
        icon_url: "https://thumbs.dreamstime.com/b/gatito-2606024.jpg",
        value: "Ahí está el detalle, que no es ni lo uno ni lo otro, sino todo lo contrario."
    },
    {
        icon_url: "https://thumbs.dreamstime.com/b/gatito-2606024.jpg",
        value: "El humor también puede hacer pensar."
    },
    {
        icon_url: "https://thumbs.dreamstime.com/b/gatito-2606024.jpg",
        value: "No se trata de hablar mucho, sino de decir algo que valga la pena."
    },
    {
        icon_url: "https://thumbs.dreamstime.com/b/gatito-2606024.jpg",
        value: "La vida es mejor cuando se enfrenta con inteligencia y una sonrisa."
    },
    {
        icon_url: "https://thumbs.dreamstime.com/b/gatito-2606024.jpg",
        value: "A veces parece que digo mucho, pero cada quien entiende lo que necesita."
    }
    ]
};
}
});

app.component("quote-card", {
props: ["icon_url", "value"],
template: `
<div class="card h-100 shadow-sm custom-card">
    <img :src="icon_url" class="card-img-top custom-img" alt="Cantinflas">
    <div class="card-body d-flex flex-column">
    <h5 class="card-title">Cantinflas</h5>
    <p class="card-text">{{ value }}</p>
    </div>
</div>
`
});

app.mount("#app");S