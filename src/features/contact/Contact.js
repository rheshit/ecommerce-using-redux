import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateField,
  submitForm,
  resetForm,
} from './contactSlice';

function Contact() {
  const dispatch = useDispatch();
  const { formData, submitted } = useSelector((state) => state.contact);

  const handleChange = (e) => {
    dispatch(updateField({ name: e.target.name, value: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitForm());
    alert(`Thank you, ${formData.name}! Your message has been received.`);
    dispatch(resetForm());
  };

  return (
    <div className="container my-5" style={{ maxWidth: 600 }}>
      <h1 className="text-center mb-4 text-primary">Contact ShopEASE</h1>
      <p className="text-center mb-4 text-secondary">
        We'd love to hear from you! Please fill out the form below or reach us directly via email or phone.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name:</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Your email address"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message:</label>
          <textarea
            className="form-control"
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Write your message here"
          />
        </div>

        <button type="submit" className="btn btn-success w-100 fw-bold">
          Send Message
        </button>
      </form>

      <div className="mt-5 text-secondary">
        <h3>Contact Information</h3>
        <p>Email: <a href="mailto:support@shopease.com">support@shopease.com</a></p>
        <p>Phone: <a href="tel:+18001234567">+1 (800) 123-4567</a></p>
        <p>Address: 123 ShopEASE Blvd, Commerce City, CA</p>
      </div>
    </div>
  );
}

export default Contact;
