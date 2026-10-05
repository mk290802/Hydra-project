import { useState } from 'react'

const Category = () => {
    const [categories, setCategories] = useState([])
    const [name, setName] = useState('')
    const [symbol, setSymbol] = useState('')

    const addCategory = (event) => {
        event.preventDefault()

        const newCategory = {
            id: Date.now(),
            name: name,
            symbol: symbol
        }

        setCategories(categories.concat(newCategory))

        setName('')
        setSymbol('')
    }

    return (
        <>
            <div>
                {categories.map(category => (
                    <div key={category.id}>
                        <div>{category.symbol}</div>
                        <p>{category.name}</p>
                    </div>
                ))}
            </div>

            <form onSubmit={addCategory}>
                <label>Category name</label>
                <input
                    value={name}
                    onChange={event => setName(event.target.value)}
                />
            </form>
        </>
    )
}

export default Category
