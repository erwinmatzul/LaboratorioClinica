class Paciente {
    constructor(nombre, edad, examen, turno) {
        this.nombre = nombre
        this.edad = edad
        this.examen = examen
        this.id = turno
        this.next = null
    }
}

class Queue {
    constructor() {
        this.frente = null;
        this.final = null
        this.length = 0
    }

    peek() {
        return this.frente
    }

    enqueue(nombre, edad, examen, turno) {

        const newNode = new Paciente(nombre, edad, examen, turno)

        if (this.length == 0) {
            this.frente = newNode
            this.final = newNode

        } else {
            this.final.next = newNode
            this.final = newNode
        }
        this.length++
        return this
    }

    data() {

        let nod = this.frente
        let html = ``

        while (nod != null) {

            html += `
        <tr>
         <td class="ps-4"><span class="badge bg-primary px-2.5 py-2">T-${nod.id}</span></td>
         <td>
             <div class="fw-semibold">${nod.nombre}</div>
             <small class="text-muted">Edad: ${nod.edad} años</small>
         </td>
         <td><span class="text-truncate d-inline-block" style="max-width: 120px;">${nod.examen}</span></td>
         <td class="text-center pe-4">
             <button class="btn btn-outline-danger btn-sm border-0 rounded-circle btn-cancelar-turno" data-turno="${nod.id}" title="Cancelar Turno">
                 <i class="fa-solid fa-user-xmark btn-cancelar-turno" data-turno="${nod.id}"></i>
             </button>
         </td>
     </tr>
        `
            nod = nod.next
        }

        tablaColaEspera.innerHTML = html
    }

    dequeue() {

        let eliminado = this.frente
        this.frente = this.frente.next
        this.length--
        this.data()
        return eliminado
    }

    getSegundoPaciente() {

        if (this.length == 0) {
            return "No hay pacientes aún"
        }

        if (this.length == 1) {
            return "Este es el ultimo pacidente"
        }

        return this.frente.next
    }

    eliminarPaciente(id) {

        if (this.length == 1) {
            this.dequeue()
        }

        const firstPointer = this.getThenIndex(id - 1)
        console.log(firstPointer)

        const holdingPointer = firstPointer.next.next

        console.log(holdingPointer)

        firstPointer.next = holdingPointer
        this.length--
        actualizarTurno()
        this.data()
        return this

    }

    getThenIndex(id) {
        let counter = 0
        let currentNode = this.frente;



        while (currentNode.id != id) {
            currentNode = currentNode.next
        }
        return currentNode
    }

}

const myQueue = new Queue()

const formRegistroPaciente = document.querySelector("#formRegistroPaciente")
const nombre = document.querySelector('#nombre')
const edad = document.querySelector("#edad")
const tipoExamen = document.querySelector("#tipoExamen")
const tablaColaEspera = document.querySelector("#tablaColaEspera")
const mensajeTabla = document.querySelector("#mensaje")
const btnLlamarSiguiente = document.querySelector("#btnLlamarSiguiente")
const txtTurnoActual = document.querySelector("#txtTurnoActual")
const txtNombreActual = document.querySelector("#txtNombreActual")
const txtExamenActual = document.querySelector("#txtExamenActual")
const txtEdadActual = document.querySelector("#txtEdadActual")
const txtTurnoProximo = document.querySelector("#txtTurnoProximo")
const txtNombreProximo = document.querySelector("#txtNombreProximo")
const listaVacia = document.querySelector(".listaVacia")
const txtProximoPaciente = document.querySelector("#txtProximoPaciente")
const tablaHistorial = document.querySelector("#tablaHistorial")
const atendidos = document.querySelector("#atendidos")
const contadorEspera = document.querySelector("#contadorEspera")

let turno = 0
let data

formRegistroPaciente.addEventListener("submit", (event) => {
    event.preventDefault()

    if (nombre.value.trim() != "" && edad.value.trim() != "" && tipoExamen.value != "") {
        mensajeTabla.classList.add("d-none")
        turno++
        myQueue.enqueue(nombre.value, edad.value, tipoExamen.value, turno)
        contadorEspera.textContent = `${myQueue.length} en espera`
        myQueue.data()
    }

    formRegistroPaciente.reset()
})
btnLlamarSiguiente.addEventListener('click', () => {

    if (myQueue.length == 0) {

        txtTurnoActual.textContent = `---`
        txtNombreActual.textContent = "---"
        txtExamenActual.textContent = "----"
        txtEdadActual.textContent = `---`

        alert("No hay pacientes registrados")
        return

    }

    if (myQueue.length == 1) {
        txtProximoPaciente.classList.add("d-none")
        listaVacia.classList.remove("d-none")
        listaVacia.textContent = "---"
        mensajeTabla.classList.remove("d-none")


    } else {

        txtProximoPaciente.classList.remove("d-none")
        listaVacia.classList.add("d-none")
        let siguiente = myQueue.getSegundoPaciente()

        txtTurnoProximo.textContent = `T-0${siguiente.id}`
        txtNombreProximo.textContent = siguiente.nombre
    }

    let valor = myQueue.dequeue()

    txtTurnoActual.textContent = `T-0${valor.id}`
    txtNombreActual.textContent = valor.nombre
    txtExamenActual.textContent = valor.examen
    txtEdadActual.textContent = `Edad: ${valor.edad} años`
    contadorEspera.textContent = `${myQueue.length} en espera`

    const texto = `Turno del paciente ${valor.nombre}`;
    const mensaje = new SpeechSynthesisUtterance(texto);
    mensaje.lang = 'es-ES';
    mensaje.rate = 1;
    mensaje.pitch = 1;
    window.speechSynthesis.speak(mensaje);


    renderizarHistorial(valor)
    atendidos.classList.add("d-none")

});


const renderizarHistorial = (valor) => {
    const html = `
      <tr>
        <td class="ps-4 fw-bold text-secondary">T-0${valor.id}</td>
        <td>${valor.nombre}</td>
        <td class="text-muted">${valor.examen}</td>
        <td class="text-end pe-4">
          <span class="badge bg-success bg-opacity-10 text-success">
            <i class="fa-solid fa-check me-1"></i>Atendido
          </span>
        </td>
    </tr>
    `;
    tablaHistorial.insertAdjacentHTML('beforeend', html);
}

tablaColaEspera.addEventListener("click", (event) => {

    if (event.target.classList.contains("btn-cancelar-turno")) {
        console.log(event.target.getAttribute("data-turno"))
        myQueue.eliminarPaciente(event.target.getAttribute("data-turno"))
    }
})