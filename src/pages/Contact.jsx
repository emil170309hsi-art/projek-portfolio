import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("guestbook");
    return saved ? JSON.parse(saved) : [];
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Harap isi semua field!");
      return;
    }
    const newMessage = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleDateString("id-ID"),
    };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem("guestbook", JSON.stringify(updatedMessages));
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-content">
          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nama</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Masukkan email Anda"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Masukkan pesan Anda"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Kirim Pesan
              </button>
            </form>
          </div>
          <div className="guestbook-section">
            <h3>Guest Book</h3>
            <div className="guestbook-messages">
              {messages.length === 0 ? (
                <p className="guestbook-empty">
                  Belum ada pesan. Jadilah yang pertama!
                </p>
              ) : (
                [...messages].reverse().map((msg) => (
                  <div className="guestbook-message" key={msg.id}>
                    <h4>{msg.name}</h4>
                    <p className="message-email">
                      {msg.email} &middot; {msg.date}
                    </p>
                    <p className="message-text">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
