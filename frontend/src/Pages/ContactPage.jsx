import React from 'react';
import './CSS/ContactPage.css';
import contactImg from '../../src/Components/Assets/Frontend_Assets/contact.jpg'; // Friendly image

const ContactPage = () => {
  const branches = [
    {
      name: "Surat Branch",
      contact: "+91 98765 43210",
      address: "123 Main Street, Surat, Gujarat, India"
    },
    {
      name: "Ahmedabad Branch",
      contact: "+91 91234 56789",
      address: "456 Business Rd, Ahmedabad, Gujarat, India"
    },
    {
      name: "Mumbai Branch",
      contact: "+91 99887 66554",
      address: "789 Corporate Ave, Mumbai, Maharashtra, India"
    }
  ];

  return (
    <div className="contact-page">
      
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Vastraa</h1>
        <p>
          At Vastraa, every customer matters. We are committed to providing fast, reliable, and friendly support. 
          Reach out to us anytime, for anything — your satisfaction is our top priority!
        </p>
      </section>

      {/* Branches Section */}
      <section className="contact-branches">
        <h2>Our Branches & Contact Details</h2>
        <div className="branches-list">
          {branches.map((branch, index) => (
            <div key={index} className="branch-card">
              <h3>{branch.name}</h3>
              <p><strong>Address:</strong> {branch.address}</p>
              <p><strong>Contact:</strong> {branch.contact}</p>
              <p>Our friendly staff is always ready to assist you face-to-face and provide personal guidance.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Section */}
      <section className="direct-contact">
        <h2>Reach Out Directly</h2>
        <p>
          For urgent queries, special requests, or to discuss your experience personally, you can contact our founder directly:
        </p>
        <p className="highlight">
          Email: <a href="mailto:gautamvastraa@gmail.com">gautamvastraa@gmail.com</a>
        </p>
        <p>
          We promise a prompt response and ensure that every concern is resolved with care and attention.  
          Your trust is the foundation of Vastraa, and we are here to support you every step of the way.
        </p>
      </section>

      {/* Image Section */}
      <section className="contact-image-section">
        <img src={contactImg} alt="Friendly Contact" />
      </section>
    </div>
  );
};

export default ContactPage;
