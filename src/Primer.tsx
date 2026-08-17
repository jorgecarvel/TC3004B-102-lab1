import React from 'react'
import {bancos} from './bancos';

function Primer() {
  
    console.log(bancos);

    const getBancoById = (name) => bancos.find ( (banco)=> banco.name===name);
    console.log(getBancoById('Sabadell'));    


    const promesa = new Promise( (resolve, reject) => {
      setTimeout( () => {
      
      },3000)
    });

    const apiKey = 'UPAkadtmwjWS7YnklGT1NXe8nBDqni3F';
    const peticion = fetch('https://api.giphy.com/v1/gifs/trending?api_key=' + apiKey);
    peticion
    .then( resp => resp.json() )
    .then( data =>{ console.log(data.data[0].url)})
    .catch( console.warn);

    
    return (
    <>
      <div>

        <h3>Lista de Bancos</h3>
        <ul>
          {bancos.map((a) => (
            <li key={a.id}>
                {a.id} — {a.name}
              </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Primer
