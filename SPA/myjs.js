const root = document.querySelector("#root")

function menu() {
    const html = <header>

    </header>

}

function navegacao()
 {
    home()
    const linkContato = document.getElementById("contato")
    linkContato.addEventListener('click,', (event) => {

        event.preventDefault()
        console.log("aqui")
        contato()
    }

    )

 }

function home() {
    const html = `<h1>Título</h1>`
    root.innerHTML = html
}

function contato() {
    const html = menu() + `<form>
    <input name="nome" type="text placeholder="Digite

    </form>`

    root.innerHTML = html

    const form = document.getElementById("myForm")
    const btn = document.getElementById("btnForm")

    btn.addEventListener("click", (event) => {
        event.preventDefault()
        
    })


}