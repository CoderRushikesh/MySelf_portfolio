import React from 'react';
import '../css/reasons.css';

const reasons = [
  { title: 'Exprience', desc: 'Java full Stack Developer @ROBOWAVES ,   Java Backend  Developer  @HH TECH  - (worked on payment module, desined payment gateway)  ' },
  { title: 'Personal Projects', desc: 'Online Delevery WebApp with backend which handles the real time transaction operations ' },
  { title: 'platforms', desc: '@LeetCode (Activily Solving Leet code problems) , @LinkedIn , @Git-Hub' },
];

const Reasons = () => {
  return (
    <section className="reasons">
      <h2> About Me </h2>
      <div className="reasons-grid">

      
        {reasons.map((r) => (
          <div className="reason-card" key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </div>
        ))}
        
      </div>
    </section>
  );
};

export default Reasons;
