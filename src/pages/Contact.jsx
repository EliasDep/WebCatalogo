import { toast } from 'react-toastify'
import './contact.css'


const Contact = () => {

    const handleSubmit = (e) => {

        e.preventDefault()
        toast.success("¡Pedido enviado con éxito! ✅")
    }

    return (

        <section id='contacto' className="contact-section">

            <div className="contact-container">

                <h2>Realizá tu pedido</h2>

                <form className="contact-form" onSubmit={handleSubmit}>

                    <div className="form-group full-width">
                        <label htmlFor="nombre">Nombre completo</label>
                        <input type="text" id="nombre" required />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="telefono">Teléfono</label>
                            <input type="tel" id="telefono" required />
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="mensaje">Detalle del pedido</label>
                        <textarea id="mensaje" rows="4" required placeholder='Productos y cantidades que deseas pedir...'></textarea>
                    </div>

                    <div className="form-buttons">
                        <button type="submit" className="send-btn">Enviar pedido</button>
                        <a
                        href=""
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whatsapp-btn"
                        >
                        Contactar por WhatsApp
                        </a>
                    </div>

                </form>

            </div>

        </section>

    )

}

export default Contact
