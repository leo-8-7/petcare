/**
 * PetCare - Funcionalidades Interativas (Entrega E8)
 * 1. Validação interativa e feedback acessível do formulário de contacto (contacto.html)
 * 2. Filtro de pesquisa em tempo real no catálogo de produtos (produtos.html)
 * 3. Calculadora de estimativa de orçamento para serviços (servicos.html)
 * 4. Botão "Voltar ao topo" dinâmico e acessível em todas as páginas
 */

document.addEventListener("DOMContentLoaded", () => {
    // =========================================================================
    // FUNCIONALIDADE 1: Validação Interativa do Formulário de Contacto
    // =========================================================================
    const formContacto = document.querySelector("main form");
    if (formContacto) {
        formContacto.setAttribute("novalidate", "");

        const feedbackBox = document.createElement("div");
        feedbackBox.id = "form-feedback";
        feedbackBox.setAttribute("role", "status");
        feedbackBox.setAttribute("aria-live", "polite");
        feedbackBox.className = "mt-3";
        formContacto.appendChild(feedbackBox);

        formContacto.addEventListener("submit", (event) => {
            event.preventDefault();
            feedbackBox.innerHTML = "";

            const nome = formContacto.querySelector("#nome");
            const email = formContacto.querySelector("#email");
            const telefone = formContacto.querySelector("#telefone");
            const assunto = formContacto.querySelector("#assunto");
            const mensagem = formContacto.querySelector("#mensagem");
            const privacidade = formContacto.querySelector("#privacidade");

            const erros = [];

            if (!nome || nome.value.trim().length < 2) {
                erros.push("Indique o seu nome completo (mínimo 2 caracteres).");
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email.value.trim())) {
                erros.push("Introduza um endereço de e-mail válido.");
            }
            if (telefone && telefone.value.trim() !== "" && !/^[0-9]{9}$/.test(telefone.value.trim())) {
                erros.push("O número de telefone deve conter exatamente 9 dígitos.");
            }
            if (!assunto || assunto.value === "") {
                erros.push("Selecione o assunto do contacto.");
            }
            if (!mensagem || mensagem.value.trim().length < 10) {
                erros.push("Escreva uma mensagem com pelo menos 10 caracteres.");
            }
            if (!privacidade || !privacidade.checked) {
                erros.push("Deve confirmar que leu a informação de privacidade.");
            }

            if (erros.length > 0) {
                const listaErros = erros.map((err) => `<li>${err}</li>`).join("");
                feedbackBox.innerHTML = `
                    <div class="alert alert-danger" role="alert">
                        <strong>Por favor, corrija os seguintes campos:</strong>
                        <ul class="mb-0 mt-1">${listaErros}</ul>
                    </div>
                `;
                return;
            }

            feedbackBox.innerHTML = `
                <div class="alert alert-success" role="alert">
                    <strong>Mensagem enviada com sucesso!</strong> Obrigado, ${nome.value.trim()}. Entraremos em contacto brevemente.
                </div>
            `;
            formContacto.reset();
        });
    }

    // =========================================================================
    // FUNCIONALIDADE 2: Pesquisa / Filtro em Tempo Real no Catálogo de Produtos
    // =========================================================================
    const mainProdutos = document.querySelector("main");
    const cardsProdutos = document.querySelectorAll("main .row .col-md-4");
    if (mainProdutos && cardsProdutos.length > 0 && document.title.includes("Produtos")) {
        const barraPesquisa = document.createElement("div");
        barraPesquisa.className = "my-3 p-3 bg-light border rounded";
        barraPesquisa.innerHTML = `
            <label for="filtro-produtos" class="form-label fw-bold">Pesquisar produto por nome ou descrição:</label>
            <input type="search" id="filtro-produtos" class="form-control" placeholder="Ex.: Brinquedo, Comedouro, Shampoo...">
            <p id="contagem-produtos" class="small text-muted mt-2 mb-0" aria-live="polite">A mostrar ${cardsProdutos.length} produto(s).</p>
        `;

        const primeiraLinha = mainProdutos.querySelector(".row");
        mainProdutos.insertBefore(barraPesquisa, primeiraLinha);

        const inputFiltro = document.getElementById("filtro-produtos");
        const textoContagem = document.getElementById("contagem-produtos");

        inputFiltro.addEventListener("input", () => {
            const termo = inputFiltro.value.trim().toLowerCase();
            let visiveis = 0;

            cardsProdutos.forEach((coluna) => {
                const conteudo = coluna.textContent.toLowerCase();
                if (conteudo.includes(termo)) {
                    coluna.classList.remove("d-none");
                    visiveis++;
                } else {
                    coluna.classList.add("d-none");
                }
            });

            textoContagem.textContent = visiveis > 0
                ? `A mostrar ${visiveis} produto(s).`
                : "Nenhum produto encontrado para a pesquisa efetuada.";
        });
    }

    // =========================================================================
    // FUNCIONALIDADE 3: Simulador de Orçamento na Página de Serviços
    // =========================================================================
    if (document.title.includes("Serviços")) {
        const secaoOrcamento = document.querySelector("main section.mt-4");
        if (secaoOrcamento) {
            const simulador = document.createElement("div");
            simulador.className = "p-3 my-3 border rounded bg-light";
            simulador.innerHTML = `
                <h3 class="h5">Simulador Rápido de Estimativa</h3>
                <div class="row g-3 align-items-end">
                    <div class="col-md-5">
                        <label for="calc-servico" class="form-label">Escolha o serviço:</label>
                        <select id="calc-servico" class="form-select">
                            <option value="15">Pet Sitting ao Domicílio (15 € / visita)</option>
                            <option value="10">Passeio de Cães (10 € / passeio)</option>
                            <option value="20">Banho e Tosa (20 € / sessão)</option>
                        </select>
                    </div>
                    <div class="col-md-4">
                        <label for="calc-qtd" class="form-label">Número de sessões/visitas:</label>
                        <input type="number" id="calc-qtd" class="form-control" min="1" max="30" value="1">
                    </div>
                    <div class="col-md-3">
                        <button type="button" id="btn-calcular" class="btn btn-primary w-100">Calcular Total</button>
                    </div>
                </div>
                <p id="resultado-orcamento" class="fw-bold mt-3 mb-0" aria-live="polite">Estimativa total: 15,00 €</p>
            `;
            secaoOrcamento.insertBefore(simulador, secaoOrcamento.querySelector("p:last-child"));

            const selectServico = document.getElementById("calc-servico");
            const inputQtd = document.getElementById("calc-qtd");
            const btnCalcular = document.getElementById("btn-calcular");
            const resultado = document.getElementById("resultado-orcamento");

            const atualizarCalculo = () => {
                const preco = parseFloat(selectServico.value) || 0;
                const qtd = Math.max(1, parseInt(inputQtd.value, 10) || 1);
                inputQtd.value = qtd;
                const total = (preco * qtd).toFixed(2).replace(".", ",");
                resultado.textContent = `Estimativa total: ${total} €`;
            };

            btnCalcular.addEventListener("click", atualizarCalculo);
            selectServico.addEventListener("change", atualizarCalculo);
        }
    }

    // =========================================================================
    // FUNCIONALIDADE 4: Botão "Voltar ao Topo" com progresso da página
    // =========================================================================
    const btnTopo = document.createElement("button");
    btnTopo.type = "button";
    btnTopo.className = "botao-voltar-topo";
    btnTopo.setAttribute("aria-label", "Voltar ao topo da página");
    btnTopo.hidden = true;
    btnTopo.innerHTML = `
        <svg class="progresso-pagina" viewBox="0 0 64 64" aria-hidden="true">
            <circle class="progresso-pagina-fundo" cx="32" cy="32" r="29"></circle>
            <circle class="progresso-pagina-valor" cx="32" cy="32" r="29"></circle>
        </svg>
        <svg class="icone-voltar-topo" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6"></path>
        </svg>
    `;
    document.body.appendChild(btnTopo);

    const anelProgresso = btnTopo.querySelector(".progresso-pagina-valor");
    const comprimentoAnel = anelProgresso.getTotalLength();
    anelProgresso.style.strokeDasharray = `${comprimentoAnel}`;
    anelProgresso.style.strokeDashoffset = `${comprimentoAnel}`;

    let atualizacaoAgendada = false;
    const atualizarProgressoPagina = () => {
        const alturaPercorrivel = document.documentElement.scrollHeight - window.innerHeight;
        const progresso = alturaPercorrivel > 0
            ? Math.min(1, Math.max(0, window.scrollY / alturaPercorrivel))
            : 0;

        anelProgresso.style.strokeDashoffset = `${comprimentoAnel * (1 - progresso)}`;
        btnTopo.hidden = window.scrollY < 160;
        atualizacaoAgendada = false;
    };

    const agendarAtualizacao = () => {
        if (!atualizacaoAgendada) {
            atualizacaoAgendada = true;
            window.requestAnimationFrame(atualizarProgressoPagina);
        }
    };

    window.addEventListener("scroll", agendarAtualizacao, { passive: true });
    window.addEventListener("resize", agendarAtualizacao);
    atualizarProgressoPagina();

    btnTopo.addEventListener("click", () => {
        const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: movimentoReduzido ? "auto" : "smooth" });
    });
});