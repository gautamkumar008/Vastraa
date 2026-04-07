import React from 'react';
import './CSS/CompanyPage.css';
import cloths from '../../src/Components/Assets/Frontend_Assets/clothings.jpg'
import employes from '../../src/Components/Assets/Frontend_Assets/Employees.jpg'


const CompanyPage = () => {
  return (
    <div className="company-page">
      {/* What We Do Section */}
      <section className="what-we-do">
        <div className="text">
          <h2>What We Do</h2>
          <p>
            Vastraa is committed to providing premium clothing for men, women, and kids. 
            We curate unique collections including casual wear, sportswear, jackets, hoodies, and accessories.
            Each item is designed with comfort, style, and durability in mind.
          </p>
        </div>
        <div className="image">
          <img src={cloths} alt="Clothing Collection" />
        </div>
      </section>

      {/* Team & Customer Focus */}
      <section className="team">
        <div className="image">
          <img src={employes} alt="Employees" />
        </div>
        <div className="text">
          <h2>Our Team & Customers</h2>
          <p>
            Our dedicated employees work passionately to design, manufacture, and deliver high-quality clothing.
            We value customer satisfaction above everything. Every collection is created to bring joy and confidence
            to our customers.
          </p>
        </div>
      </section>

      {/* Join Us */}
      <section className="join">
        <h2>Join Vastraa</h2>
        <p>
          We are always looking for creative minds, passionate designers, and dedicated staff to join our team.
          If you want to be a part of a growing company that values innovation and customer happiness, reach out
          to us today.
        </p>
        <button className="btn btn-primary">Apply Now</button>
      </section>

      {/* Values & Mission */}
      <section className="values">
        <div className="card">
          <h3>Our Mission</h3>
          <p>Deliver exceptional clothing that combines comfort, style, and quality to customers worldwide.</p>
        </div>
        <div className="card">
          <h3>Our Vision</h3>
          <p>Become a leading clothing brand known for creativity, customer satisfaction, and innovation.</p>
        </div>
        <div className="card">
          <h3>Our Values</h3>
          <p>Quality, Integrity, Innovation, Customer First, and Passion for Fashion.</p>
        </div>
      </section>
    </div>
  );
};

export default CompanyPage;
