"use client";

import React, { useState } from 'react';
import { TrendingUp, Users, Target } from 'lucide-react';

const visionData = [
  {
    id: 'vibrant',
    title: 'A Vibrant Society',
    description: 'Vision 2030 is creating a vibrant society in which all citizens can thrive and pursue their passions. A strong social infrastructure is underpinned by a society that values cultural traditions, national pride, and modern amenities all while embodying the spirit of modern Islam and providing effective social services.',
    icon: Users,
    bgImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  },
  {
    id: 'thriving',
    title: 'A Thriving Economy',
    description: 'Vision 2030 creates a thriving economy where everyone has the opportunity to succeed. By providing a supportive business environment for businesses of all sizes and investing in education to prepare for the jobs of the future, Saudi Arabia is creating an exciting and prosperous future for all.',
    icon: TrendingUp,
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  },
  {
    id: 'ambitious',
    title: 'An Ambitious Nation',
    description: 'Vision 2030 creates an ambitious nation committed to efficiency and accountability at all levels, including building a government that is effective, transparent, accountable, empowering, and high-performing.',
    icon: Target,
    bgImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  }
];

const VisionSection = () => {
  const [activeBg, setActiveBg] = useState(null); // Start with no background image
  const [activeCardId, setActiveCardId] = useState(null); // Start with no active card

  const handleMouseEnter = (image, id) => {
    setActiveBg(image);
    setActiveCardId(id);
  };

  const handleMouseLeave = () => {
    setActiveBg(null); // Reset to default background
    setActiveCardId(null); // Reset active card
  };

  return (
    <section className="relative w-full min-h-screen flex items-center py-20 px-6 overflow-hidden">
      {/* Default Background Color */}
      <div className="absolute inset-0 bg-[#242021] z-0" />

      {/* Dynamic Background Image */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
          ${activeBg ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}`}
        style={{ 
          backgroundImage: activeBg ? `url(${activeBg})` : 'none'
        }}
      />
      
      {/* Background Overlay with Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 
        transition-opacity duration-1000 ${activeBg ? 'opacity-100' : 'opacity-0'}`} />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 border border-white/20 rounded-full z-15" />
      <div className="absolute bottom-10 right-20 w-20 h-20 border border-white/10 rounded-lg z-15 rotate-12" />
      <div className="absolute top-1/2 right-5 w-16 h-16 border border-white/15 z-15 transform rotate-45" />

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl md:font-bold mb-6 bg-[#ffd17a] bg-clip-text text-transparent">
            Our Visions
          </h2>
          <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {visionData.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className={`group relative p-8 lg:p-10 flex flex-col justify-between min-h-[400px] 
                  border border-white/20 
                  transition-all duration-500 ease-out transform cursor-pointer
                  ${activeCardId === card.id 
                    ? 'bg-[#242021]/10 scale-105 border-white/40 shadow-2xl shadow-white/20' 
                    : 'bg-[#242021]/5 hover:bg-white/8 hover:scale-102 hover:border-white/30'
                  }`}
                onMouseEnter={() => handleMouseEnter(card.bgImage, card.id)}
                onMouseLeave={handleMouseLeave}
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {/* Card Background Blur Effect */}
                <div className={`absolute inset-0 rounded-xl backdrop-blur-md transition-opacity duration-500 
                  ${activeCardId === card.id ? 'opacity-100' : 'opacity-0'}`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`mb-6 transition-all duration-300 ${activeCardId === card.id ? 'scale-110' : ''}`}>
                    <IconComponent 
                      size={48} 
                      className={`${card.iconColor} transition-all duration-300`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className={`text-3xl lg:text-4xl font-bold mb-6 transition-all duration-300
                    ${activeCardId === card.id ? 'text-white' : 'text-gray-100'}`}>
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-lg leading-relaxed transition-all duration-300
                    ${activeCardId === card.id ? 'text-gray-200' : 'text-gray-300'}`}>
                    {card.description}
                  </p>
                </div>

                {/* Card Number */}
                <div className={`absolute top-6 right-6 w-8 h-8 rounded-full border border-white/30 
                  flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${activeCardId === card.id ? 'bg-white/20 text-white' : 'text-gray-400'}`}>
                  {index + 1}
                </div>

                {/* Hover Effect Lines */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${card.iconColor.replace('text-', 'from-')} to-transparent 
                  transition-all duration-500 ${activeCardId === card.id ? 'w-full' : 'w-0'}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;