import '../styles/components/pages/HomePage.css'
const HomePage = (props) => {
    return (
        <main className="holder">
            <div className="homeimg">
                <img src="images/home/img01.jpg" />
            </div>
            <div className="columnas">
                <div className="bienvenidos left">
                    <h2>Bienvenidos</h2>
                    <p> Bienvenido a Hardware PC
Tu lugar de confianza para la venta y reparación de componentes de computadora.
Contamos con una amplia variedad de piezas y repuestos de alta calidad, además de un servicio técnico especializado que garantiza soluciones rápidas y seguras para tu equipo.

Nuestro objetivo es que tu PC funcione al máximo rendimiento, ya sea para trabajo, estudio o gaming.
Explorá nuestro catálogo y descubrí las mejores opciones en placas de video, memorias RAM, procesadores, discos SSD, fuentes y mucho más. </p>
                </div>
                <div className="testimonios right">
                    <h2>Testimonios</h2>
                    <div className="testimonio">
                        <span className="cita">Simplemente Excelente</span>
                        <span className="autor">Juan Perez</span>
                    </div>
                </div>

            </div>
        </main>
    )
}
export default HomePage;