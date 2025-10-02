import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import { products } from '../data/products.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Filter from '../components/Filter.jsx'
import './products.css'


const Products = () => {

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("Todos")
    const [price, setPrice] = useState(5000)
    const [selectedProduct, setSelectedProduct] = useState(null)

    const categories = [ ...new Set(products.map((p) => p.category)) ]


    const filtered = products.filter ((p) => {

        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === "Todos" ? true : p.category === category
        const matchesPrice = p.price <= price

        return matchesSearch && matchesCategory && matchesPrice
    })


    return (

        <section id='productos' className="product-section">

            <h2>Frutos Secos y Harinas Saludables</h2>
            <p>Descubre nuestra selección de frutos secos y harinas de la más alta calidad.
                Productos 100% <br></br> naturales, sin aditivos ni conservantes, para una alimentación saludable.
            </p>

            <SearchBar products={products} onSearch={setSearch} />

            <Filter
                categories={categories}
                selected={category}
                setSelected={setCategory}
                price={price}
                setPrice={setPrice}
            />

            <div className="product-grid">
                {filtered.length > 0 ? (
                filtered.map((p) => <ProductCard key={p.id} product={p} onViewMore={ () => setSelectedProduct(p) } />)
                ) : (
                <p className="no-results">No se encontraron productos</p>
                )}
            </div>

            <ProductModal
                product={selectedProduct}
                onClose={ () => setSelectedProduct(null) }
            />

        </section>

    )
    
}

export default Products
