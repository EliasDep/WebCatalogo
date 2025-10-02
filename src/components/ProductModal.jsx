import './productmodal.css'


export default function ProductModal ({ product, onClose }) {

    if (!product) return null


    return (

        <div className="modal-overlay" onClick={onClose}>

            <div className="modal-content" onClick={ (e) => e.stopPropagation() }>

                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

                <img src={product.image} alt={product.name} className="modal-img" />

                <h2>{product.name}</h2>
                <p className="modal-description">{product.description}</p>
                <p><strong>Información nutricional:</strong> {product.nutrition}</p>
                <p><strong>Precio 100g:</strong> ${product.price}</p>

                <span className="stock-badge">En stock</span>

            </div>

        </div>

    )

}
