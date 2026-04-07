import React from 'react';
import './CSS/AboutPage.css';
import founderImg from '../../src/Components/Assets/Frontend_Assets/gautamkumar.jpg'; // Replace with your image path
import teamImg from '../../src/Components/Assets/Frontend_Assets/team.jpg'; // Replace with your team image

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Vastraa</h1>
        <p>
          Vastraa is a premium clothing brand dedicated to providing high-quality, stylish, and comfortable apparel for men, women, and kids.
          We believe in combining fashion with functionality to make every customer feel confident and satisfied.
        </p>
      </section>

      {/* Employees & Hard Work */}
      <section className="about-team">
        <div className="team-text">
          <h2>Our Dedicated Team</h2>
          <p>
            Our employees work tirelessly to design, manufacture, and deliver clothing that meets the highest standards.
            Every piece is crafted with attention to detail, ensuring quality, durability, and style. 
            We value our team’s dedication and passion—they are the heart of Vastraa.
          </p>
        </div>
        <div className="team-image">
          <img src={teamImg} alt="Our Team" />
        </div>
      </section>

      {/* Vision */}
      <section className="about-vision">
        <h2>Our Vision</h2>
        <p>
          To be a leading global clothing brand known for creativity, innovation, quality, and customer happiness.
          We aim to make every individual feel confident, stylish, and valued through our thoughtfully designed apparel.
        </p>
      </section>

         {/* Future Plans */}
      <section className="about-future">
        <h2>What’s Next for Vastraa</h2>
        <p>
          We are constantly innovating to provide better experiences for our customers, partners, and employees. Some of our future initiatives include:
        </p>
        <ul>
          <li>Launching a Multi-Vendor Marketplace to allow smaller sellers and designers to sell on Vastraa.</li>
          <li>Hosting Developer & Design Meetups to encourage tech innovation and collaborative projects.</li>
          <li>Expanding our global reach with new branches and online services.</li>
          <li>Introducing sustainable clothing lines with eco-friendly fabrics.</li>
          <li>Implementing advanced AI tools for personalized shopping experiences.</li>
        </ul>
      </section>

              {/* Founder */}
      <section className="founder-section">
        <h2>Founder & Owner</h2>
        <div className="founder-card">
          <img src={founderImg} alt="Gautam Kumar" />
          <div className="founder-info">
            <h3>GautamKumar</h3>
            <p>
              GautamKumar founded Vastraa with a vision to create a clothing brand that focuses on quality, customer satisfaction, and innovation.
              His passion for fashion and dedication to providing premium apparel drives the company forward.
              Under his guidance, Vastraa continues to expand its collections and reach more customers worldwide.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
