import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand } from "@fortawesome/free-solid-svg-icons";


export default function Home({ goToStep }) {
  return (
    <div className="container">
      <FontAwesomeIcon icon={faExpand} style={{ fontSize: "50px",color:'#583723ff' }} />

      <h1>Scan.Tap.Split</h1>
      <p>Just snap n  instantly split the bill! No math.no drama</p>
      <button  className='buttons'
        
        onClick={() => goToStep(1)}
      >Scan Bill</button>
      <button className='btn-2'
       
        onClick={() => goToStep(2)}
      >Add Manually</button>
    </div>
  );
}
