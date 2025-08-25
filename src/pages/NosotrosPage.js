import '../styles/components/pages/NosotrosPage.css'
const NosotrosPage = (props) => {
    return (
        <main className="holder">
            <div className="historia">
                <h2>Historia</h2>
                <h3>Hardware PC nació del sueño de tres amigos: Franco, Thiago y Julio.
Desde chicos compartían la misma pasión por la informática y pasaban horas desarmando computadoras, probando componentes y ayudando a quienes tenían problemas con sus equipos.

Con el tiempo, esa curiosidad se transformó en conocimiento, y ese conocimiento en un proyecto. Decidieron unir fuerzas para crear un espacio donde cualquiera pudiera encontrar componentes de calidad y un servicio técnico confiable.</h3>
            
            </div>
            <div className="staff">
                <h2>Staff</h2>
                <div className="personas">
                    <div className="persona">
                        <img src="images/nosotros/nosotros1.jpg" alt="Juan Gomez" />
                        <h5>Franco Veppo</h5>
                        <h6>Técnico en Hardware</h6>
                        <h5>
Especialista en diagnóstico y reparación de equipos, con experiencia en optimización de rendimiento y armado de PCs a medida.</h5>
                    </div>
                    <div className="persona">
                        <img src="images/nosotros/nosotros2.jpg" alt="Diana Reyes" />
                        <h5>Thiago Romero</h5>
                        <h6>Atención al Cliente</h6>
                        <h5>
Encargado de asesorar a nuestros clientes, ofreciendo recomendaciones personalizadas para elegir los mejores componentes según cada necesidad.</h5>
                    </div>
                    <div className="persona">
                        <img src="images/nosotros/nosotros3.jpg" alt="Roberto Zaptos" />
                        <h5>Julio Silva</h5>
                        <h6>Área de Ventas</h6>
                        <h5>Responsable de gestionar nuestro catálogo de productos y garantizar precios competitivos con componentes de última generación</h5>
                    </div>

                </div>
            </div>
        </main>
    )
}
export default NosotrosPage;