function Contact() {
  return (
    <section id="contact">
      <h2>Contacto</h2>
      <form className="contact-form">
        <input type="text" placeholder="Tu nombre" />
        <input type="email" placeholder="Tu email" />
        <textarea placeholder="Tu mensaje"></textarea>
        <button type="submit">Enviar</button>
      </form>
    </section>
  )
}

export default Contact