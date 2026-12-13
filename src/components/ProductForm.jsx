import { useState } from "react";

function ProductForm({onUpdateProduct}) {
const [title,setTitle] = useState('')
const [price,setPrice] = useState('')
const [selectedCategory,setSelectedCategory] = useState('')
const [stock,setStock] = useState('')
const [error,setError] = useState('')
const handleSubmit = (event) => {
    event.preventDefault()
    const parsedPrice = Number(price)
    const parsedStock = Number(stock)
    if (
      title.trim() === '' ||
      selectedCategory.trim() === '' ||
      parsedPrice <= 0 ||
      Number.isNaN(parsedPrice) ||
      parsedStock < 0 ||
      Number.isNaN(parsedStock) ||   
      String(stock).trim() === '' 
    ) {
      setError('Enter a title and category, a price greater than 0, and stock of 0 or more.')
      return        
    }
   onUpdateProduct({id:Date.now(),title: title.trim(), price: parsedPrice , stock: parsedStock, category: selectedCategory.trim()})
   setTitle('')
   setPrice('')
   setSelectedCategory('')
   setStock('')
   setError('')
}

return(
  <form className="product-form" onSubmit={handleSubmit}>
   <input type="text" placeholder="Title" value={title} onChange={(event)=> setTitle(event.target.value)}/>
   <input type="number" placeholder="Price" value={price} onChange={(event)=>setPrice(event.target.value)}/>
   <input type="text" placeholder="Category" value={selectedCategory} onChange={(event)=>setSelectedCategory(event.target.value)}/>
   <input type="number" placeholder="Stock" value={stock} onChange={(event)=>setStock(event.target.value)}/>
   <button type="submit">Add product</button>
   {error && <p className="error-message">{error}</p>} 
  </form>
 )}

export default ProductForm