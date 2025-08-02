import imagenTest from "../assets/imagenTest.jpg";
import styles from "./features.module.css";
export default function Features() {
  return (
    <>
      <h2>Caracteristicas Principales</h2>
      <section id="features" className={styles.features}>
        <div class="card" style={{ width: "18rem" }}>
          <img src={imagenTest} class="card-img-top" alt="..." />
          <div class="card-body">
            <p class="card-text">
              Coloridos: tienen plumas muy vistosas (rojo, azul, amarillo,
              verde). Inteligentes: pueden aprender palabras y sonidos..
            </p>
          </div>
        </div>
        <div class="card" style={{ width: "18rem" }}>
          <img src={imagenTest} class="card-img-top" alt="..." />
          <div className="card-body">
            <p class="card-text">
              Coloridos: tienen plumas muy vistosas (rojo, azul, amarillo,
              verde). Inteligentes: pueden aprender palabras y sonidos..
            </p>
          </div>
        </div>
        <div class="card" style={{ width: "18rem" }}>
          <img src={imagenTest} class="card-img-top" alt="..." />
          <div class="card-body">
            <p class="card-text">
              Coloridos: tienen plumas muy vistosas (rojo, azul, amarillo,
              verde). Inteligentes: pueden aprender palabras y sonidos..
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
