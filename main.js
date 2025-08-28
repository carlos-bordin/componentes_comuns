
const array_botoes_de_modal = document.querySelectorAll(`[data-funcao*="alternador-de-modal"]`)
var modals_criados = []

class Modal {
    #modal_visivel = false

    constructor(btn, conteudo) {
        this.btn = btn
        this.conteudo_modal = conteudo

        this.btn.addEventListener("click", (evento) => {
            this.mostrar()
        })
        this.conteudo_modal.addEventListener("click", (evento) => {
            if (evento.target != this.conteudo_modal) return
            this.esconder()
        })
    }

    mostrar() {
        this.#modal_visivel = true
        this.conteudo_modal.style.display = "block"
    }

    esconder() {
        this.#modal_visivel = false
        this.conteudo_modal.style.display = "none"
    }
}

array_botoes_de_modal.forEach(btn => {
    let conteudo_encontrado = document.querySelector(`#${btn.getAttribute("data-target")}`)

    if (conteudo_encontrado) {
        let modal_novo = new Modal(btn, conteudo_encontrado)
        modals_criados.push(modal_novo)
    } else {
        btn.setAttribute('disabled', true)
        console.log(`Serviço de Modals:\nNão achei a caixa do modal que tenha o id "${btn.getAttribute("data-target")}".\nVou desligar o botão sem modal.`)
    }
});
