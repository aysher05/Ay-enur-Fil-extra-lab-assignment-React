import React from 'react';
import './MyProfile.css';

const MyProfile = () => {
  return (
    <div className="profile-container">
      <h1 className="main-title">My Profile</h1>
      
      <section className="section-box">
        <h2>Basic Information</h2>
        <p>Name: <strong>Ayşenur Fil</strong></p>
        <p>Student ID: 2023502126</p>
        <p>Department: MIS</p>
        <p>Year: Junior</p>
      </section>
      
      <section className="section-box odd">
        <h2>About Me</h2>
        <p>Favorite Color: Blues</p>
        <p>Favorite Food: Hamburger</p>
        <p>Hobby: Cycling</p>
        <p>Dream Job:Web Developer </p>
      </section>
      
      <section className="section-box">
        <h2>My Skills</h2>
        <ul className="skill-list">
            <li>HTML</li>
            <li>CSS (learning now!)</li>
            <li>Microsoft Excel</li>
            <li>Communication</li>
        </ul>
      </section>
      
      <section className="section-box odd">
        <h2>My Goals This Semester</h2>
        <ol className="goals-list">
            <li>Learn web development</li>
            <li>Build a personal website</li>
            <li>Master JavaScript</li>
        </ol>
      </section>
      
      <section className="quote-section">
        <h2>My Favorite Quote</h2>
        <blockquote>
            “Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.”
― Marcus Aurelius , Meditations
        </blockquote>
      </section>
      
      <section className="contact-section">
        <h2>Contact Me</h2>
        <p>Email: aysenur.fil@gmail.com</p>
      </section>

      <hr className="crazy-line" />
      
      <footer className="crazy-footer">
        <p>Last Updated: October 2025</p>
        <p>&copy; 2025 Ayşenur FİL. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MyProfile;