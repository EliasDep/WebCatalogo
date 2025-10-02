import './filter.css'


export default function Filter ({ selected, setSelected }) {

    const categories = ["Todos", "Harinas", "Frutos Secos", "Semillas", "Mixes"]

    return (

        <div className="filters-container">
            
            <div className="categories">

                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`filter-btn ${selected === cat ? "active" : ""}`}
                        onClick={() => setSelected(cat)}
                    >
                        {cat}
                    </button>
                ))}

            </div>

        </div>

    )

}
