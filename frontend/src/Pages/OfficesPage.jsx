import React from 'react';
import './CSS/OfficesPage.css';
import officeImg from '../../src/Components/Assets/Frontend_Assets/offce.jpg'
import suratofficeImg from '../../src/Components/Assets/Frontend_Assets/suratofc.jpg'
import AhmedabadofficeImg from '../../src/Components/Assets/Frontend_Assets/ahemdabadofc.jpeg'
import MumbaiofficeImg from '../../src/Components/Assets/Frontend_Assets/Mumbaiofc.jpg'

const OfficesPage = () => {
  const branches = [
    {
      name: "Surat Branch",
      image: suratofficeImg,
      address: "123 Main Street, Surat, Gujarat, India",
      employees: 10,
      contact: "+91 98765 43210"
    },
    {
      name: "Ahmedabad Branch",
      image: AhmedabadofficeImg,
      address: "456 Business Rd, Ahmedabad, Gujarat, India",
      employees: 15,
      contact: "+91 91234 56789"
    },
    {
      name: "Mumbai Branch",
      image: MumbaiofficeImg,
      address: "789 Corporate Ave, Mumbai, Maharashtra, India",
      employees: 20,
      contact: "+91 99887 66554"
    }
  ];

  return (
    <div className="offices-page">
      <div 
        className="offices-hero" 
        style={{ backgroundImage: `url(${officeImg})` }}
      >
        <h1>Our Offices</h1>
        <p>Meet our team and visit our branches to experience Vastraa in person!</p>
      </div>

      <section className="branches">
        {branches.map((branch, index) => (
          <div key={index} className="branch-card">
            <div className="branch-image">
              <img src={branch.image} alt={branch.name} />
            </div>
            <div className="branch-info">
              <h2>{branch.name}</h2>
              <p><strong>Address:</strong> {branch.address}</p>
              <p><strong>Employees:</strong> {branch.employees} friendly staff ready to assist you face-to-face</p>
              <p><strong>Contact:</strong> {branch.contact}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="join-us">
        <h2>Join Our Team</h2>
        <p>
          We are constantly growing and looking for passionate individuals to join our branches.
          If you want to be part of a company that values innovation and customer satisfaction,
          reach out to us today and explore opportunities!
        </p>
        <button className="btn-apply">Apply Now</button>
      </section>
    </div>
  );
};

export default OfficesPage;
