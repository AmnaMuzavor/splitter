import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

export default function BillItems({ goToStep, items, setItems }) {
  const [newItem, setNewItem] = useState({ name: "", price: "" });
  const [tax, setTax] = useState(0);
  const [tip, setTip] = useState(0);

  // Add new item manually
  const addItem = () => { 
    if (newItem.name && newItem.price) { 
      setItems([...items, newItem]); 
      setNewItem({ name: "", price: "" }); 
    } 
  };

  const deleteItem = (i) => setItems(items.filter((_, idx) => idx !== i));

  // Calculate total including tax and tip
  const totalAmount = () => {
    const sum = items.reduce((acc, i) => acc + parseFloat(i.price || 0), 0);
    return (sum + parseFloat(tax || 0) + parseFloat(tip || 0)).toFixed(2);
  };

  return (
    <div className="container" style={{ gap: '12px', boxSizing: 'border-box' }}>
      <h2>Bill Items</h2>

      {/* for adding manual item */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px', marginBottom: '10px' }}>
        <input 
          type="text" 
          placeholder="Item name" 
          value={newItem.name} 
          onChange={e => setNewItem({ ...newItem, name: e.target.value })} 
          className="input" 
        />
        <input 
          type="number" 
          placeholder="Price" 
          value={newItem.price} 
          onChange={e => setNewItem({ ...newItem, price: e.target.value })} 
          className="input" 
        />
      </div>

      <button className='buttons' onClick={addItem}>
        Add Item
      </button>

        {/* items from bill it show */}
      <div>
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "8px",
              alignItems: "center",
              padding: "8px",
              marginBottom: "8px",
              background: "white",
              borderRadius: "8px"
            }}
          >
            <div style={{ gridColumn: "span 4", textAlign: "left", padding: "8px" }}>
              {item.name}
            </div>

            <div style={{ gridColumnStart: 5, textAlign: "center", padding: "8px" }}>
              ${item.price}
            </div>

            <div style={{ gridColumnStart: 6, textAlign: "center" }}>
              <button
                onClick={() => deleteItem(i)}
                style={{
                  color: "red",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <hr className='hr' />

      {/* Tax & Tip */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' , justifyContent:'space-evenly'}}>
        <input 
          type="number" 
          placeholder="Tax" 
          value={tax} 
          onChange={e => setTax(e.target.value)} 
          className="input" 
          style={{ width: '30%' }} 
        />
        <input 
          type="number" 
          placeholder="Tip" 
          value={tip} 
          onChange={e => setTip(e.target.value)} 
          className="input" 
          style={{ width: '30%' }} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <b>Total: ${totalAmount()}</b>
      </div>

      <button className='buttons' onClick={() => goToStep(3)}>
        Continue
      </button>
    </div>
  );
}
