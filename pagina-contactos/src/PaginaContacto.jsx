import { useState } from "react"; //importamos useState para manejar los datos del formulario

function PaginaContacto() {
  //Declaran lso estados para campo del formulario
  const [fecha, setFecha] = useState("");
  const [respuestaSiNo, setRespuestaSiNo] = useState("");
  const [opcionSeleccionada, setopcionSeleccionada] = useState("");

  // Funcion que se ejecuta al mirar el formulario
  const manejarEnvio = (e) => {
    e.preventDefault(); // previene q se cargue la pagina
    console.log("Fecha: ", fecha);
    console.log("Si o No ", respuestaSiNo);
    console.log("Opcion Seleccionada: ", opcionSeleccionada);
    alert("Formulario Enviado Ver consola");
  };
  return (
    //Contenedor con estilos apra el formulario
    <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "5px" }}>
        Formulario de Contacto
      </h2>

      {/*Formulario ejecuta manejar envio al enviar*/}
      <form onSubmit={manejarEnvio}>
        {/* Campo de Fecha */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Fecha:
          </label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        {/* Seleccion Si o No */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            ¿Aceptas los Terminos?
          </label>
          <select
            value={respuestaSiNo}
            onChange={(e) => setRespuestaSiNo(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Seleccione</option>
            <option value="si">SI</option>
            <option value="no">NO</option>
          </select>
        </div>

        {/* Seleccion Varias Opciones*/}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Selecciona una opcion:
          </label>
          <select
            value={opcionSeleccionada}
            onChange={(e) => setopcionSeleccionada(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Seleccione una opcion</option>
            <option value="opcion1">Opcion 1</option>
            <option value="opcion2">Opcion 2</option>
            <option value="opcion3">opcion 3</option>
          </select>
        </div>
        {/* Boton enviar */}
        <button
          type="submit"
          style={{
            width: "100px",
            padding: "10px",
            backgroundColor: "#4CAf50",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Enviar Carajo
        </button>
      </form>
    </div>
  );
}

export default PaginaContacto;
