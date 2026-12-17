import { useState } from 'react'
import container from './assets/contenedor.svg'
import logo from './assets/Logo.png'
import img from './assets/photo.svg'
import check from './assets/checked.svg'
import cust from './assets/customer.svg'
import emailIcon from './assets/email.png'
import whatsappIcon from './assets/whatsapp.png'
import tiktokicon from './assets/tiktok.png'
import instagramicon from './assets/instagram.png'
import './App.css'

  const telefono = "584140928798";
  const mensaje = "Hola, más información por favor";
  const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

function App() {
  const [openFaq, setOpenFaq] = useState(0)
  

  const faqs = [
    {
      question: '¿Necesito experiencia previa para usar la guía?',
      answer: 'No. Empezamos desde cero: cómo crear tu cuenta, validar proveedores confiables y calcular el costo puesto en tu puerta.',
    },
    {
      question: '¿Cuánto tarda el envío de los productos de la tienda?',
      answer: 'Los tiempos varían según el producto y tu ubicación. Confirmamos el envío y el seguimiento en menos de 48 horas.',
    },
    {
      question: '¿Cómo agendo una asesoría personalizada?',
      answer: 'Haz clic en “Enviar Mensaje” o escríbenos por teléfono o correo para coordinar una sesión según tu disponibilidad.',
    },
  ]

  return (
    <>
    <section id="top">
    <div className="header">
      <img src={logo} className="logo" width="294" height="98" alt="logo" />
    </div>
    </section> 
    
    <section id="home">
      <svg className="curve-art home-curves" viewBox="0 20 1450 420" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="curve-desktop" d="M1010 -30 C1070 95 1125 120 1240 135 S1380 155 1470 210" />
        <path className="curve-mobile" d="M990 -30 C1050 100 1110 135 1230 145 S1380 175 1470 230" />
      </svg>
      <div className="dos-columnas">
        <div className="columna-texto">
          <h2>Compra Diferente</h2>
          <h2 className='orange'>Importa Inteligente</h2>
          <p>Elige tu camino hoy: adquiere productos seleccionados listos para envío inmediato en nuestra tienda, o domina el proceso completo para importar desde China con nuestra guía práctica y asesoría.</p>
          
          <div className='buttoms'>
            <a href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"><button className='button-orange'>Compra Guías</button></a>
            <a href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"><button className='button-gray'>Asesórate</button></a>
          </div>
          
          </div>
        <div className='columna-img'>
          <img src={container} className="base" width="750" height="550" alt="Contenedor-img"/>
        </div>
      </div>
    </section>

    <section id="info">
      <svg className="curve-art info-curves" viewBox="80 0 1450 720" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="curve-desktop" d="M-30 35 C120 70 145 315 360 290 C535 270 645 100 825 150 S1045 380 1220 355 C1360 335 1380 205 1470 185" />
        <path className="curve-mobile" d="M-30 75 C120 95 135 345 350 315 C535 290 615 145 790 185 S1010 395 1190 365 C1350 340 1380 240 1470 265" />
      </svg>
      <div className="dos-columnas">
        <div className='columna-img'>
          <img src={img} className="base" width="600" height="700" alt="Contenedor-img"/>
        </div>

        <div className="columna-texto">
          <h2>Guía Digital: Importa desde China a Venezuela</h2>
          <p>Compra directo de la fábrica, reduce costos con nuestro método documentado.</p>
          <br />

          <div className='opciones'>
          <img src={check} className='columna-iz'/>

          <div className='columna-dere'>
          <h4>Asesoría Opcional</h4>
          <p>Acompañamiento 1 a 1 para tu primera importación</p>
          </div>

          </div>


          <br />
          
          <div className='opciones'>
          <img src={cust} className='columna-iz'/>

          <div className='columna-dere'>
          <h4>Proveedores Verificados</h4>
          <p>Filtra fábricas confiables y seguras</p>
          </div>

          </div>

          <div className='buttoms'>
            <a href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"><button className='button-orange'>Comprar Guía Digital</button></a>
           <a href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer">
                <button className='button-gray'>Solicitar Asesoría</button></a> 
          </div>
          
          </div>
      </div>
    </section>

    <section id='funtion'>
      <svg className="curve-art function-curves" viewBox="180 120 1120 540" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="curve-desktop" d="M-30 385 C150 355 260 155 465 180 S710 380 905 340 C1085 305 1135 135 1290 115 S1410 165 1470 205" />
        <path className="curve-mobile" d="M-30 405 C145 365 260 185 470 210 S720 400 920 350 C1090 305 1160 160 1310 145 S1415 190 1470 230" />
      </svg>
      <div className="columna-texto">
          <h2>¿Cómo Funciona?</h2>
          <p>Transparencia desde tu primer click, ya sea comprando o importando</p>
        </div>

      <div className='opciones-grid'>
        <div className='opciones-orange'>
          <h4>1. Elige tu camino</h4>
          <p>Compra productos importados en stock o adquiere la guía digital para hacerlo por tu cuenta.</p>
        </div>
        <div className='opciones-orange'>
          <h4>2. Pago seguro</h4>
          <p>Acceso inmediato a la guía en PDF tras el pago, o confirmación de envío en menos de 48 horas.</p>
        </div>
        <div className='opciones-orange'>
          <h4>3. Soporte directo</h4>
          <p>Resolvemos dudas sobre garantía de productos o sobre tu primera cotización con proveedores</p>
        </div>
      </div>

    </section>

    <br />

      <section id="faq" className="faq-section" aria-labelledby="faq-title">
        <svg className="curve-art faq-curves" viewBox="0 0 1360 500" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="curve-desktop" d="M-40 450 C150 400 300 205 525 230 S800 415 990 380 C1170 350 1230 165 1370 115 S1450 105 1490 135" />
          <path className="curve-mobile" d="M-30 465 C155 420 315 235 535 260 S805 445 1010 400 C1190 355 1240 205 1380 160 S1450 155 1490 185" />
        </svg>
        <div className="faq-grid">
          <div className="faq-list">
            <h2 id="faq-title">Preguntas Frecuentes</h2>

            <div className="faq-accordion">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index

                return (
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                    <button
                      className="faq-question"
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-chevron" aria-hidden="true" />
                    </button>
                    {isOpen && <p className="faq-answer">{faq.answer}</p>}
                  </div>
                )
              })}
            </div>
          </div>

          <aside className="contact-card" aria-label="Información de contacto">
            <h2>Conócenos</h2>
            <p className="contact-subtitle">Escríbenos directo.</p>

            <a
              className="contact-row"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="contact-icon" src={whatsappIcon} alt="WhatsApp" />
              <span>+58 4140928798</span>
            </a>

            <a className="contact-row" href="mailto:importastore.c@gmail.com">
              <img className="contact-icon" src={emailIcon} alt="" />
              <span>importastore.c@gmail.com</span>
            </a>

            <a
              className="contact-button"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar Mensaje
            </a>
          </aside>
        </div>
      </section>
      <div className="ticks"></div>
      <section id="footer">
        <p>© 2026 Importa Store  Compra diferente. Importa inteligente.</p>
        <a href="https://www.tiktok.com/@importastore.sc?_r=1&_t=ZS-9BQroXakqy0"><img src={tiktokicon} className='icon-footer' alt="tik tok" /></a>
        <a href="https://www.instagram.com/importastore.sc?obrf=MXB4NTg1NmU5M2ZxaA=="><img src={instagramicon} className='icon-footer' alt="instagram" /></a>
      </section>
    </>
  )
}

export default App
