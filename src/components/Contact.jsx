import React, { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    reply_to: '',
    subject: '', // Konu alanı eklendi
    phone: '05',
    message: '',
    honeypot: '' // Spam koruması için gizli alan
  });

  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const container = document.querySelector('.contact-container');
    container.classList.add('visible');

    const elements = document.querySelectorAll('.contact-header, .contact-form > *');
    elements.forEach((el, index) => {
      setTimeout(() => el.classList.add('visible'), (index + 1) * 150);
    });
  }, []);

  const validate = (data) => {
    const e = {};
    if (!data.name.trim()) e.name = 'Ad ve soyad gerekli';
    if (!data.reply_to.trim()) e.reply_to = 'E-posta gerekli';
    if (!data.subject.trim()) e.subject = 'Konu belirtmelisiniz';
    if (!data.phone.trim() || !/^05\d{8,9}$/.test(data.phone)) e.phone = 'Geçerli telefon numarası gerekli';
    if (!data.message.trim()) e.message = 'Mesaj boş olamaz';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate(formData);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    // Honeypot kontrolü
    if (formData.honeypot) {
      console.log("Bot tespiti!");
      return; // Formu gönderme
    }

    setSending(true);

    const templateParams = {
      from_name: formData.name,
      phone: formData.phone,
      message: formData.message
    };

    try {
      await emailjs.send(
        'service_pbs933s',
        'template_7lgvkmw',
        templateParams,
        'zLcvQh3U4OBlshR3-'
      );
      setFormData({ name: '', reply_to: '', subject: '', phone: '05', message: '', honeypot: '' });
      toast.success('Mesajınız başarıyla gönderildi!');
    } catch (err) {
      console.error('EmailJS hata:', err);
      toast.error('Mesaj gönderilirken bir hata oluştu.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact-container">
        <div className="contact-header">
          <h1>İletişime Geç</h1>
          <p>Bir şey danışmak, sohbet etmek veya proje konuşmak istersen buradayım.</p>
        </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Spam koruması için gizli alan */}
            <input type="text" name="honeypot" style={{ display: 'none' }} value={formData.honeypot} onChange={handleChange} tabIndex="-1" autoComplete="off" />

            <div className="form-group">
              <label htmlFor="name">Adınız Soyadınız</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Ahmet Yılmaz" required />
              {errors.name && <small className="error">{errors.name}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="reply_to">E-posta Adresiniz</label>
              <input type="email" id="reply_to" name="reply_to" value={formData.reply_to} onChange={handleChange} placeholder="ornek@mail.com" required />
              {errors.reply_to && <small className="error">{errors.reply_to}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Konu</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Proje hakkında..." required />
              {errors.subject && <small className="error">{errors.subject}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Numaranız (05 ile başlamalı)</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="05XXXXXXXXX" required />
              {errors.phone && <small className="error">{errors.phone}</small>}
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Mesajınız</label>
              <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} placeholder="Mesajınızı buraya yazın..." required />
              {errors.message && <small className="error">{errors.message}</small>}
            </div>

            <button type="submit" className="submit-btn full-width" disabled={sending}>
              {sending ? 'Gönderiliyor...' : 'Gönder'}
            </button>
          </form>
      </div>

      <div className="social-links-footer">
        <div className="social-links-container">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub profilini ziyaret et">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
          <a href="https://wa.me/905555555555" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp'tan mesaj gönder">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" color="#25D366"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.296-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413z"/></svg>
          </a>
          <a href="https://twitter.com/intent/tweet?text=Merhaba!" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter'da paylaş">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" color="#1DA1F2"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.299 1.634 4.218 3.803 4.659-.4.088-.823.126-1.26.126-.305 0-.6-.028-.886-.084.607 1.883 2.372 3.256 4.465 3.303-1.623 1.274-3.669 2.032-5.892 2.032-.382 0-.76-.022-1.13-.066 2.099 1.353 4.606 2.148 7.321 2.148 8.788 0 13.599-7.277 13.599-13.587 0-.205-.005-.41-.013-.614a9.66 9.66 0 0 0 2.38-2.475z"/></svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram profilini ziyaret et">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook profilini ziyaret et">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" color="#1877F2"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
