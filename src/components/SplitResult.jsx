import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShareAlt, faArrowLeft, faHome } from "@fortawesome/free-solid-svg-icons";


export default function SplitResult({ goToStep, people }) {
  function calculateSplit() {
    const result = [];
    for (let i = 0; i < people.length; i++) {
      const person = people[i];
      let total = 0;
      for (let j = 0; j < person.items.length; j++) {
        total += parseFloat(person.items[j].price || 0);
      }
      result.push({ name: person.name, total: total.toFixed(2) });
    }
    return result;
  }

  function handleShare() {
    const splits = calculateSplit();
    let text = '';
    for (let i = 0; i < splits.length; i++) {
      text += splits[i].name + ': $' + splits[i].total + '\n';
    }

    if (navigator.share) {
      navigator.share({ title: 'Bill Split', text })
        .catch(() => {
          
          navigator.clipboard.writeText(text);
          alert('Share failed. Split copied to clipboard!');
        });
    } else {
      navigator.clipboard.writeText(text);
      alert('Split result copied to clipboard!');
    }
  }

  const splits = calculateSplit();

  return (
    <div className="container" style={{gap: '12px', boxSizing: 'border-box' }} >
       <button  onClick={() => goToStep(3)} style={{  color: '#8f8782ff',border:'none',background:'none' }}>
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
      <h2>Split Results</h2>
     

      {splits.map((p, i) => (
        <div key={i} className="item">
          <b>{p.name}</b>: ${p.total}
        </div>
      ))}

      
       
        <button className='buttons-sp' onClick={handleShare} >Share
          
<FontAwesomeIcon icon={faShareAlt} />
        </button>

        <button className='buttons-sp' onClick={() => goToStep(0)} >
        <FontAwesomeIcon icon={faHome} /> Back To Home
        </button>
     
      </div>
  );
}
