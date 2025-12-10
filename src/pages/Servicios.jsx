import React from 'react'
import { Link } from 'react-router-dom'

function Servicios() {
  return (
     <div style={{ 
       textAlign: 'center', 
       backgroundColor: '#ffffffff', 
       color: '#000000ff', 
       minHeight: '100vh', 
       padding: '20px' 
     }}>
       <h1>| SERVICIOS RESIDENT EVIL MARKET |</h1>
       <hr style={{ borderColor: '#ff0000' }} />
 
       <main style={{ maxWidth: '800px', margin: '20px auto', lineHeight: '1.6' }}>
         <p>En <strong>Resident Evil Market</strong> ofrecemos servicios pensados para los fans de la saga:</p>
         <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '20px auto' }}>
           <li>📦 Envío seguro y rápido de tus juegos y coleccionables.</li>
           <li>💾 Soporte y guía para ediciones digitales y físicas.</li>
           <li>🧟‍♂️ Recomendaciones personalizadas según tu estilo de juego y saga favorita.</li>
           <li>🎮 Acceso a eventos y lanzamientos exclusivos de Resident Evil.</li>
         </ul>
         <p>Todo esto con la seguridad y calidad que caracteriza al universo RE, para que tu experiencia sea intensa y sin interrupciones.</p>
       </main>
 
       <Link to="/">
         <button style={{
           marginTop: '20px',
           padding: '10px 20px',
           backgroundColor: '#ff0000',
           color: '#fff',
           border: 'none',
           borderRadius: '5px',
           fontWeight: 'bold',
           cursor: 'pointer'
         }}>
           Volver al Inicio
         </button>
       </Link>
     </div>
   );
 }
 
 export default Servicios;
 