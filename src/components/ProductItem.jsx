import { useState } from "react";

function ProductItem({product,onDelete,onUpdate}) {
  const [editTitle,setEditTitle] = useState(product.title || '')
  const [editAmount,setEditAmount] = useState(product.price !== undefined ? product.price : '')
  const [editStock,setEditStock] = useState(product.stock !==undefined ? product.stock : '')
  const [error,setError] = useState('')
  const [isEditing,setIsEditing] = useState(false)

  const handleSave = () => {
    const parsedPrice = Number(editAmount)
    const parsedStock = Number(editStock) 
    if (
      editTitle.trim() === '' ||
      parsedPrice <= 0||
      Number.isNaN(parsedPrice) ||
      String(editStock).trim() === '' ||
      parsedStock < 0 ||
      Number.isNaN(parsedStock)
    ) {
        setError('Enter a title, a price greater than 0, and stock of 0 or more.')
        return
    }
    onUpdate({
      ...product,
      title: editTitle.trim(),
      price: parsedPrice,
      stock: parsedStock
    })
    setError('')
    setIsEditing(false)               
  }

  const handleCancel = () => {
    setEditTitle(product.title)
    setEditAmount(product.price)
    setEditStock(product.stock)
    setError('')
    setIsEditing(false)
  }

  
  return(
      <li className="product-item">
      {isEditing === false ? (
       <>
       <div className="product-details">
       Title : {product.title} |
       Category : {product.category} | 
       Price : ${Number(product.price).toFixed(2)} | 
       {Number(product.stock) === 0 ? (
       <span className="out-of-stock">Out of Stock</span> 
      ) : ( `Stock : ${product.stock}`
       )}
       </div>
       <div className="product-actions">
       <button className="delete-button" type="button" onClick={()=>onDelete(product.id)}>Delete</button>
       <button type="button" onClick={()=>setIsEditing(true)}>Edit</button> 
       </div>
      </>
      ) : (
      <div className="product-edit">
      <input type="text" placeholder="Title" value={editTitle} onChange={(event)=>setEditTitle(event.target.value)}/>
      <input type="number" placeholder="Price" value={editAmount} onChange={(event)=>setEditAmount(event.target.value)}/>
      <input type="number" placeholder="Stock" value={editStock} onChange={(event)=>setEditStock(event.target.value)}/>
      {error && <p className="error-message">{error}</p>}
      <div className="product-edit-actions">
      <button type="button" onClick={handleSave}>Save</button>
      <button className="cancel-button" type="button" onClick={handleCancel}>Cancel</button>
       </div>
       </div>       
    )}
 </li>
)}

export default ProductItem