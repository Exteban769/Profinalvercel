import React from 'react';

function Inicio() {
  return (
    <>
      <div style={{ textAlign: 'center', backgroundColor: '#ffffffff', color: '#000000ff', minHeight: '100vh', padding: '20px' }}>
        <h1>| BIENVENIDOS A RESIDENT EVIL MARKET |</h1>
        <hr style={{ borderColor: '#ff0000' }} />

        <main style={{ maxWidth: '800px', margin: '20px auto', lineHeight: '1.6' }}>
          <p>Adéntrate en el oscuro universo de <strong>Resident Evil</strong>, donde la supervivencia y el terror se combinan para ofrecer experiencias inolvidables.</p>
          <p>Explora los juegos clásicos y modernos de la saga, desde la mansión Spencer hasta Raccoon City y más allá. Cada título ofrece enemigos aterradores, puzzles estratégicos y una historia que atrapa desde el primer momento.</p>
          <p>Prepárate para enfrentarte a zombis, criaturas mutantes y la corporación Umbrella mientras buscas sobrevivir en escenarios escalofriantes llenos de misterio y acción intensa.</p>
        </main>

        <img 
          src="/img_juegos/re0.jpg" 
          alt="Resident Evil 0" 
          style={{ width: '40%', margin: '20px', borderRadius: '10px', boxShadow: '0 0 20px rgba(255,0,0,0.7)' }} 
        />
        <img 
          src="/img_juegos/re2.jpg" 
          alt="Resident Evil 2" 
          style={{ width: '40%', margin: '20px', borderRadius: '10px', boxShadow: '0 0 20px rgba(255,0,0,0.7)' }} 
        />
        <br />

        <a 
          href="/productos" 
          style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', backgroundColor: '#ff0000', color: '#fff', borderRadius: '5px', textDecoration: 'none', fontWeight: 'bold' }}
        >
          Ver todos los juegos
        </a>
      </div>
    </>
  )
}

export default Inicio;