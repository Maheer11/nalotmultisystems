import React from 'react';

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent mb-6">
            About Us
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Learn more about our company, our mission, and the team behind our innovative solutions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-violet-200 h-10 w-full border-2 border-violet-600 rounded-md my-4 p-2">
            <h1 className='text-center font-mono font-extrabold'>We are about Development</h1>
          </div>
        
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50">
            <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-slate-300 leading-relaxed">
              To be the leading provider of innovative solutions that transform businesses and create lasting value in the digital age.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
