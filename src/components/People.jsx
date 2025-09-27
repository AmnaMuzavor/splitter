import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";


export default function People({ goToStep, people, setPeople, items, setItems }) {
  const [newPerson, setNewPerson] = useState("");

  const addPerson = () => {
    if (newPerson.trim()) {
      setPeople([...people, { name: newPerson, items: [] }]);
      setNewPerson("");
    }
  };

  const deletePerson = (i) => setPeople(people.filter((_, idx) => idx !== i));

  const toggleItemForPerson = (itemIndex, personIndex) => {
    const updatedPeople = [...people];
    const person = updatedPeople[personIndex];
    const item = items[itemIndex];
    if (!person.items) person.items = [];
    const exists = person.items.find(i => i.name === item.name);
    if (exists) {
      person.items = person.items.filter(i => i.name !== item.name);
    } else {
      person.items.push(item);
    }
    setPeople(updatedPeople);
  };

  return (
    <div className="container" style={{   gap: '12px', boxSizing: 'border-box'}} >
      <h3>Add People</h3>

      {people.map((p, i) => (
        <div key={i} className="person">
          <span>{p.name}</span>
        <button  className =  "del-p-icon" onClick={() => deletePerson(i)}>
  <FontAwesomeIcon icon={faTrash} />
</button>

        </div>
      ))}

      <div className='input-add-p'>
        <input type="text" placeholder="Person name" value={newPerson} onChange={e => setNewPerson(e.target.value)} className="input" />
        <button className='add-p-btn' onClick={addPerson}>  <FontAwesomeIcon icon={faPlus} /></button>
      </div>
      <hr  className='hr'  />

      <h3>Assign Items </h3>
      {items.map((item, itemIndex) => (
        <div key={itemIndex} className="item" >
          <span>{item.name} - ${item.price}</span>
          <div style={{ display: 'flex', gap: '5px' }}>
            {people.map((p, personIndex) => {
              const assigned = p.items.find(i => i.name === item.name);
              return (
                <button
                
                  key={personIndex}
                  onClick={() => toggleItemForPerson(itemIndex, personIndex)}
                  style={{
                    background: assigned ? '#bf6a6a' : '#d1a2a2',
                    color: 'white',
                    padding: '5px 10px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <button onClick={() => goToStep(4)} style={{ display: "block",
          margin: "0 auto 20px",
    
           padding: '10px', 
             background: '#bf6a6a',
          color: "white",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",

              border:'none',
              
              width: '60%', marginBottom: '10px' 
              }}>Continue </button>
    </div>
  );
}
