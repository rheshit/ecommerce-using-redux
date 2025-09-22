import React from 'react';
import { useSelector } from 'react-redux';

function About() {
  const content = useSelector((state) => state.about.content);

  return (
    <div className='text-center mt-5 d-flex flex-column justify-content-center align-items-center gap-4'>
      <h2>{content.title}</h2>
      <h4>{content.description}</h4>
      <div>
        <ul className='d-flex flex-wrap justify-content-center align-items-center gap-4'>
          <h3>Why Shop With Us?</h3>
          {content.benefits.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <em className='fw-bold'>{content.closing}</em>
    </div>
  );
}

export default About;
