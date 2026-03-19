import React from 'react';
import Navbar from '../components/layouts/Navbar';
import Footer from '../components/layouts/Footer';

export default function About() {
  return (
    <>
    <Navbar />
      <div className="pt-24">
        <AboutContent />
      </div>
    <Footer />
    </>
  );
};

function AboutContent() {
    return (
            <div className="text-center">
      <section className="font-bold text-4xl bg-primary">
        <h1>About Trice Academy</h1>
        <p>Your gateway to professional excellence</p>
      </section>

      <section className="bg-primary text-black">
        <h2 className="font-bold text-2xl">Our Mission</h2>
        <p className="px-60">
          At Trice Academy, we are committed to providing high-quality education
          and training to empower learners with skills needed for success in
          today's competitive world.
        </p>
      </section>

      <section className="bg-primary text-black">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Excellence</h3>
            <p>Striving for the highest standards in education</p>
          </div>
          <div className="value-card">
            <h3>Innovation</h3>
            <p>Embracing new technologies and teaching methods</p>
          </div>
          <div className="value-card">
            <h3>Integrity</h3>
            <p>Maintaining transparency and trust with our community</p>
          </div>
          <div className="value-card">
            <h3>Inclusivity</h3>
            <p>Creating opportunities for everyone to learn and grow</p>
          </div>
        </div>
      </section>

      <section className="bg-primary text-black">
        <h2>Our Team</h2>
        <p>
          Our dedicated team of experienced educators and professionals is passionate
          about delivering exceptional learning experiences to our students.
        </p>
      </section>
    </div>
    );
}