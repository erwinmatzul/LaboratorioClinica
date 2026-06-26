
class Paciente {
    constructor(nombre, edad, examen, turno) {
        this.nombre = nombre
        this.edad = edad
        this.examen = examen
        this.id = turno
        this.next = null;
        this.prev = null
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null
        this.tail = null
        this.length = 0
    }

    append(nombre, edad, examen, turno) {

        const newNode = new Paciente(nombre, edad, examen, turno)

        if (this.length == 0) {
            this.head = newNode
            this.tail = newNode

        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.length++;
        return this;
    }

    data() {

        let nod = this.head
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
    eliminarInicio() {

        let eliminado = this.head

        if (this.length == 1) {
            this.head = null
            this.tail = null

        } else {
            this.head = this.head.next
            this.head.prev = null
        }

        this.length--
        this.data()
        return eliminado
    }

    getSegundoPaciente() {

        return this.head.next
    }

    eliminarPaciente(id) {

        if (this.length == 1 && this.head.id == id) {
            this.length = 0
            this.head = null
            this.tail = null
            tablaColaEspera.innerHTML = ""
            mensaje.classList.remove("d-none")

        } else if (this.head.id == id) {
            let siguiente = this.head.next
            siguiente.prev = null
            this.head = siguiente
            this.length--
            this.data()

        } else if (this.tail.id == id) {
            let anterior = this.tail.prev
            anterior.next = null
            this.tail = anterior
            this.length--
            this.data()

        } else {
            let inicio = this.head

            while (inicio.id != id) {
                inicio = inicio.next
            }

            let anterior = inicio.prev
            let siguiente = inicio.next
            anterior.next = siguiente
            siguiente.prev = anterior
            this.length--
            this.data()
        }

        contadorEspera.textContent = `${this.length} en espera`
    }
}

class dataHistorial {
    constructor(id, nombre, examen) {
        this.id = id
        this.nombre = nombre
        this.examen = examen
        this.next = null
    }
}

class Stack {
    constructor() {
        this.top = null;
        this.bottom = null
        this.length = 0
    }

    renderizarHistorial() {

        let nod = this.top
        let html = ``

        while (nod != null) {

            html += `
      <tr>
        <td class="ps-4 fw-bold text-secondary">T-0${nod.id}</td>
        <td>${nod.nombre}</td>
        <td class="text-muted">${nod.examen}</td>
        <td class="text-end pe-4">
          <span class="badge bg-success bg-opacity-10 text-success">
            <i class="fa-solid fa-check me-1"></i>Atendido
          </span>
        </td>
    </tr>
        `
            nod = nod.next
        }

        tablaHistorial.innerHTML = html
    }

    push(id, nombre, examen) {
        const newNode = new dataHistorial(id, nombre, examen)

        if (this.length == 0) {
            this.top = newNode
            this.bottom = newNode

        } else {
            const holdingPointer = this.top
            this.top = newNode
            this.top.next = holdingPointer
        }
        this.length++
        this.renderizarHistorial()
        return this
    }
}

const myDoublyLinkedList = new DoublyLinkedList()
const stack = new Stack()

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
        myDoublyLinkedList.append(nombre.value, edad.value, tipoExamen.value, turno)
        contadorEspera.textContent = `${myDoublyLinkedList.length} en espera`
        myDoublyLinkedList.data()
    }

    formRegistroPaciente.reset()
})
btnLlamarSiguiente.addEventListener('click', () => {

    if (myDoublyLinkedList.length == 0) {

        txtTurnoActual.textContent = `---`
        txtNombreActual.textContent = "---"
        txtExamenActual.textContent = "----"
        txtEdadActual.textContent = `---`

        alert("No hay pacientes registrados")
        return

    }

    if (myDoublyLinkedList.length == 1) {
        txtProximoPaciente.classList.add("d-none")
        listaVacia.classList.remove("d-none")
        listaVacia.textContent = "---"
        mensajeTabla.classList.remove("d-none")


    } else {

        txtProximoPaciente.classList.remove("d-none")
        listaVacia.classList.add("d-none")
        let siguiente = myDoublyLinkedList.getSegundoPaciente()

        txtTurnoProximo.textContent = `T-0${siguiente.id}`
        txtNombreProximo.textContent = siguiente.nombre
    }

    let valor = myDoublyLinkedList.eliminarInicio()

    txtTurnoActual.textContent = `T-0${valor.id}`
    txtNombreActual.textContent = valor.nombre
    txtExamenActual.textContent = valor.examen
    txtEdadActual.textContent = `Edad: ${valor.edad} años`
    contadorEspera.textContent = `${myDoublyLinkedList.length} en espera`

    const texto = `Turno del paciente ${valor.nombre}`;
    const mensaje = new SpeechSynthesisUtterance(texto);
    mensaje.lang = 'es-ES';
    mensaje.rate = 1;
    mensaje.pitch = 1;
    window.speechSynthesis.speak(mensaje);

    stack.push(valor.id, valor.nombre, valor.examen)
    atendidos.classList.add("d-none")

});

tablaColaEspera.addEventListener("click", (event) => {

    if (event.target.classList.contains("btn-cancelar-turno")) {
        console.log(event.target.getAttribute("data-turno"))
        myDoublyLinkedList.eliminarPaciente(event.target.getAttribute("data-turno"))
    }
})