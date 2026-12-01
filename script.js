// WhatsApp da PET BC Boutique (DDI + DDD + Número)
const WHATSAPP_BOUTIQUE = "5547999999999";

// Produtos da Loja
const produtos = [
    {
        id: 1,
        nome: "Coleira & Guia Dourada Clássica",
        categoria: "roupas-acessorios",
        categoriaLabel: "Roupas & Acessórios",
        preco: 89.90,
        descricao: "Acabamento elegante com ferragens resistentes e conforto para passeios diários.",
        imagem: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        nome: "Moletom Boutique Aconchego",
        categoria: "roupas-acessorios",
        categoriaLabel: "Roupas & Acessórios",
        preco: 74.90,
        descricao: "Modelagem anatômica para cães e gatos que não limita os movimentos.",
        imagem: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        nome: "Cama Royal Veludo Pérola",
        categoria: "camas-conforto",
        categoriaLabel: "Camas & Conforto",
        preco: 169.00,
        descricao: "Enchimento fofinho com bordas elevadas para apoiar a cabeça e aquecer.",
        imagem: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        nome: "Manta Microfibra Toque de Nuvem",
        categoria: "camas-conforto",
        categoriaLabel: "Camas & Conforto",
        preco: 54.90,
        descricao: "Super macia, leve e perfeita para sofá, caminha ou caixa de transporte.",
        imagem: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        nome: "Brinquedo Corda & Pelúcia Divertida",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos",
        preco: 38.00,
        descricao: "Estimula brincadeiras saudáveis e ajuda a aliviar o tédio em casa.",
        imagem: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        nome: "Bolinha Interativa para Pets",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos",
        preco: 32.50,
        descricao: "Material atóxico e resistente para gastar energia com segurança.",
        imagem: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        nome: "Petiscos Naturais Assados 150g",
        categoria: "nutricao-higiene",
        categoriaLabel: "Nutrição & Higiene",
        preco: 27.90,
        descricao: "Receita saborosa e nutritiva para agrados e treinos no dia a dia.",
        imagem: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        nome: "Shampoo Suave Cães & Gatos 300ml",
        categoria: "nutricao-higiene",
        categoriaLabel: "Nutrição & Higiene",
        preco: 42.00,
        descricao: "Limpeza delicada com aroma agradável e cuidado com a pelagem.",
        imagem: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80"
    }
];

let sacola = JSON.parse(localStorage.getItem("petBcBoutiqueSacola")) || [];
let filtroAtivo = "todos";
let buscaAtual = "";

// Elementos do DOM
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchProduct");
const cartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

function formatarBRL(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarLoja() {
    productsGrid.innerHTML = "";

    const lista = produtos.filter(item => {
        const matchCat = filtroAtivo === "todos" || item.categoria === filtroAtivo;
        const matchBusca = item.nome.toLowerCase().includes(buscaAtual.toLowerCase()) ||
                           item.descricao.toLowerCase().includes(buscaAtual.toLowerCase());
        return matchCat && matchBusca;
    });

    if (lista.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#666;">Nenhum produto encontrado.</p>`;
        return;
    }

    lista.forEach(prod => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.nome}" class="product-img">
            <div class="product-body">
                <span class="product-cat">${prod.categoriaLabel}</span>
                <h3 class="product-title">${prod.nome}</h3>
                <p class="product-desc">${prod.descricao}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatarBRL(prod.preco)}</span>
                    <button class="add-btn" onclick="adicionarItem(${prod.id})">
                        <i class="fas fa-plus"></i> Sacola
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        filtroAtivo = btn.dataset.category;
        renderizarLoja();
    });
});

searchInput.addEventListener("input", e => {
    buscaAtual = e.target.value;
    renderizarLoja();
});

function adicionarItem(id) {
    const existente = sacola.find(i => i.id === id);
    if (existente) {
        existente.qtd++;
    } else {
        const prod = produtos.find(p => p.id === id);
        sacola.push({ ...prod, qtd: 1 });
    }
    salvarSacola();
    mostrarToast("Adicionado à sacola da PET BC Boutique!");
}

function mudarQtd(id, delta) {
    const item = sacola.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        sacola = sacola.filter(i => i.id !== id);
    }
    salvarSacola();
}

function removerItem(id) {
    sacola = sacola.filter(i => i.id !== id);
    salvarSacola();
}

function salvarSacola() {
    localStorage.setItem("petBcBoutiqueSacola", JSON.stringify(sacola));
    atualizarSacola();
}

function atualizarSacola() {
    const totalQtd = sacola.reduce((acc, item) => acc + item.qtd, 0);
    cartCount.textContent = totalQtd;

    if (sacola.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Sua sacola está vazia.<br>Escolha itens especiais para seu pet.</p>`;
        cartTotal.textContent = "R$ 0,00";
        return;
    }

    cartItems.innerHTML = "";
    let soma = 0;

    sacola.forEach(item => {
        soma += item.preco * item.qtd;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <span>${formatarBRL(item.preco)}</span>
                <div class="qty-box">
                    <button onclick="mudarQtd(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="mudarQtd(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removerItem(${item.id})" aria-label="Remover item">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.textContent = formatarBRL(soma);
}

function abrirSacola() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("active");
}

function fecharSacola() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", abrirSacola);
closeCartBtn.addEventListener("click", fecharSacola);
cartOverlay.addEventListener("click", fecharSacola);

checkoutBtn.addEventListener("click", () => {
    if (sacola.length === 0) {
        alert("Adicione algum produto à sacola antes de finalizar.");
        return;
    }

    const nome = document.getElementById("buyerName").value.trim();
    const endereco = document.getElementById("buyerAddress").value.trim();
    const pagamento = document.getElementById("buyerPayment").value;

    if (!nome || !endereco) {
        alert("Preencha seu nome e endereço (ou 'Retirar na boutique').");
        return;
    }

    let msg = `👑 *PEDIDO - PET BC BOUTIQUE* 👑\n\n`;
    msg += `*Cliente:* ${nome}\n`;
    msg += `*Entrega:* ${endereco}\n`;
    msg += `*Pagamento:* ${pagamento}\n\n`;
    msg += `*Itens:*\n`;

    let total = 0;
    sacola.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        msg += `• ${item.qtd}x ${item.nome} (${formatarBRL(sub)})\n`;
    });

    msg += `\n*Total: ${formatarBRL(total)}*`;

    window.open(`https://wa.me/${WHATSAPP_BOUTIQUE}?text=${encodeURIComponent(msg)}`, "_blank");
});

function prepararAgendamento(servico) {
    document.getElementById("serviceOption").value = servico;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const tutor = document.getElementById("tutorName").value.trim();
    const pet = document.getElementById("petInfo").value.trim();
    const servico = document.getElementById("serviceOption").value;
    const data = document.getElementById("serviceDate").value.split("-").reverse().join("/");

    const msg = `👑 *AGENDAMENTO - PET BC BOUTIQUE* 🐾\n\n` +
                `Olá! Gostaria de agendar um horário:\n` +
                `• *Tutor:* ${tutor}\n` +
                `• *Pet:* ${pet}\n` +
                `• *Serviço:* ${servico}\n` +
                `• *Data:* ${data}`;

    window.open(`https://wa.me/${WHATSAPP_BOUTIQUE}?text=${encodeURIComponent(msg)}`, "_blank");
});

function mostrarToast(texto) {
    toast.textContent = texto;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
}

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

renderizarLoja();
atualizarSacola();