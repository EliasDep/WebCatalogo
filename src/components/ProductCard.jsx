import { FaChevronDown } from 'react-icons/fa'
import './productcard.css'


export default function ProductCard ({ product, onViewMore }) {

    return (

        <div className="card">

            <div className="price-tag">${product.price}</div>

            <img src={product.image} alt={product.name} />

            <div className="card-content">

                <h3>{product.name}</h3>
                <p>{product.textShort}</p>

                <button className="btn" onClick={onViewMore}>
                    Ver más <FaChevronDown className='icon' />
                </button>

            </div>

        </div>

    )

}
