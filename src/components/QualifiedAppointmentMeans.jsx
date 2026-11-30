import React from 'react';
import './QualifiedAppointmentMeans.css';

export default function QualifiedAppointmentMeans() {
  return (
    <section className="section-wrapper qualified-appointment-section" id="qualified-appointment">
      <div className="container">
        {/* Exact Heading */}
        <h2 className="qualified-heading">Qualified Appointment Means</h2>

        {/* ONE Single Elegant Card with ONLY the Exact Sentence */}
        <div className="qualified-single-card">
          <p className="qualified-sentence">
            The patient is booked for a treatment, is within the clinic's service area, and shows up for the consultation.
          </p>
        </div>
      </div>
    </section>
  );
}
