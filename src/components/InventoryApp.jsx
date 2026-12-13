import { useState } from "react"
import useLocalStorage from '../hooks/useLocalStorage'
import { useEffect } from "react"
import ProductForm from './ProductForm.jsx'
import ProductItem from './ProductItem.jsx'

function InventoryApp() {
 const [products,setProducts] = useLocalStorage('inventory-products',[])
 const [searchQuery,setSearchQuery] = useState('')
 const [error,setError] = useState('')
 const [isLoading,setIsLoading] = useState(false)
 const [inStockOnly,setInStockOnly] = useState(false)
 const [sortOrder,setSortOrder] = useState('default')
 const query = searchQuery.trim().toLowerCase()
 const filteredProducts = products.filter((product) => 
    product.title.toLowerCase().includes(query) && 
    (!inStockOnly || product.stock > 0))
 const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === 'low-to-high') return a.price - b.price
  if (sortOrder === 'high-to-low') return b.price - a.price
  return 0
 })

 const totalProducts = products.length
 const totalInventoryValue = products.reduce((total,product)=> total + Number(product.price) * Number(product.stock),0)
 const outOfStockCount = products.filter((product)=> Number(product.stock) === 0).length
 const handleDelete = (idToDelete)=> {
    setProducts((prev)=> 
    prev.filter((item)=> item.id !== idToDelete))
 }

 const handleUpdate = (updatedProduct)=> {
    setProducts((prev)=> 
    prev.map((item)=> item.id === updatedProduct.id ? updatedProduct : item ))}

const handleOnUpdateProduct = (newProduct) => {
    setProducts((prev)=> [...prev,newProduct])
}

const handleReset = () => {
  setSearchQuery('')
  setInStockOnly(false)
  setSortOrder('default')
}

const handleReloadApiData = async () => {
  setIsLoading(true)
  setError('')
  try {
    const response = await fetch('https://dummyjson.com/products?limit=15')
    if (!response.ok) {
      throw new Error(`Failed to load products: HTTP ${response.status}`)
    }
    const data = await response.json()
    setProducts(data.products)
  } catch (fetchError) {
    setError(fetchError.message)
  } finally {
    setIsLoading(false)
  }
}

 useEffect (()=> {   
 async function fetchProduct() {
   if(products.length === 0) {
   setIsLoading(true)
   try {
    const response = await fetch(`https://dummyjson.com/products?limit=15`)
    if(!response.ok) {
     throw new Error(`No product found with HTTP ${response.status}`)
    }
    const data = await response.json()
    setProducts(data.products)
   } catch (fetchError) {
    setError(fetchError.message)
   } finally {
    setIsLoading(false)
   }
  }
}
fetchProduct()
},[products.length, setProducts])

return (
<div className="inventory-app">
 <ProductForm onUpdateProduct={handleOnUpdateProduct} />
 <div className="inventory-controls">
 <input
  type="text"
  placeholder="Search by title"
  value={searchQuery}
  onChange={(event) => setSearchQuery(event.target.value)}
 />
 <label className="stock-filter">
 <input type="checkbox"
 checked={inStockOnly}
 onChange={(event) => setInStockOnly(event.target.checked)}
 />
 in Stock Only    
</label> 

<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
  <option value="default">Default</option>
  <option value="low-to-high">Price: Low to High</option>
  <option value="high-to-low">Price: High to Low</option>
</select>
 </div>

<div className="inventory-stats">
<p>Total Products: {totalProducts}</p>
<p>Out of Stock Count: {outOfStockCount}</p>
<p>Total Inventory Value: ${totalInventoryValue.toFixed(2)}</p>
</div>

<div className="inventory-actions">
<button
  type="button"
  onClick={handleReset}
  disabled={
    searchQuery === '' &&
    !inStockOnly &&
    sortOrder === 'default'
  }
>
  Reset Filters
</button>
<button type="button" onClick={handleReloadApiData}>
  Reload API Data
</button>
</div>

{error && <p className="error-message">{error}</p>}
{isLoading && <p>Loading products...</p>}

{sortedProducts.length === 0 ? (
  <p>No products found</p>
) : (
  <ul className="product-list">
    {sortedProducts.map((product) => (
      <ProductItem
        key={product.id}
        product={product}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    ))}
  </ul>
)}
</div>
)}

export default InventoryApp