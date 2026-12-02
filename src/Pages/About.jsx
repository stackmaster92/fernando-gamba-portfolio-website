import React, { useEffect, memo, useMemo, useState, useRef } from "react"
import { FileText, Code, Award, Globe, ArrowUpRight, Sparkles, UserCheck, ChevronDown, ChevronUp, Briefcase, Building2, Calendar, CheckCircle2, TrendingUp, Zap, MapPin, ChevronLeft, ChevronRight, X, Database, Server, Cloud, Target, Layers, Monitor, Network, Brain, Settings } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import aakScience from "../images/companies/AAK Science.png"
import druidLearning from "../images/companies/Druid Learning.png"
import worldsource from "../images/companies/Worldsource Wealth Management.png"
import ehsLeaders from "../images/companies/EHS Leaders.png"
import voilaVoice from "../images/companies/VoilaVoice.png"
import gravitate from "../images/companies/Gravitate.png"
import ashleighBurwood from "../images/companies/Ashleigh & Burwood.png"
import bandOfCoders from "../images/companies/Band of Coders.png"
import gappGroup from "../images/companies/Gapp Group.png"
import santex from "../images/companies/Santex.png"
import xoor from "../images/companies/Xoor.png"
import accelOne from "../images/companies/AccelOne.png"
import unitedVirtualities from "../images/companies/United Virtualities.png"
import headsUp from "../images/companies/HeadsUp Marketing.png"
import upwork from "../images/companies/Upwork.png"
import { certificates as certificateList } from "../data/certificates"

const companyImages = {
  "AAK Science": aakScience,
  "Druid Learning": druidLearning,
  "Worldsource Wealth Management": worldsource,
  "EHS Leaders": ehsLeaders,
  "VoilaVoice": voilaVoice,
  "Gravitate": gravitate,
  "Ashleigh & Burwood": ashleighBurwood,
  "Band of Coders": bandOfCoders,
  "Gapp Group": gappGroup,
  "Santex": santex,
  "Xoor": xoor,
  "AccelOne": accelOne,
  "United Virtualities": unitedVirtualities,
  "HeadsUp Marketing": headsUp,
  "Upwork": upwork,
}

// Memoized Components
const Header = memo(() => (
  <div className="text-left lg:mb-8 mb-2">
    <div className="relative group" data-aos="zoom-in-up" data-aos-duration="600">
      <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 w-full">
        <span className="text-[#a78bfa]">01.</span>
        <span className="text-[#a855f7]">About Me</span>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-[#a855f7]/60 to-transparent ml-2"></span>
      </h2>
    </div>
    <p 
      className="mt-2 text-gray-400 max-w-2xl text-base sm:text-lg flex items-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-purple-400" />
      Senior AI & Software Engineer · Software Architect · Technology Leader
      <Sparkles className="w-5 h-5 text-purple-400" />
    </p>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 sm:py-0 sm:pb-0 p-0 py-2 pb-2">
    <div 
      className="relative group" 
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {/* Optimized gradient backgrounds with reduced complexity for mobile */}
      <div className="absolute -inset-6 opacity-[25%] z-0 hidden sm:block">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 rounded-full blur-2xl animate-spin-slower" />
        <div className="absolute inset-0 bg-gradient-to-l from-fuchsia-500 via-rose-500 to-pink-600 rounded-full blur-2xl animate-pulse-slow opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600 via-cyan-500 to-teal-400 rounded-full blur-2xl animate-float opacity-50" />
      </div>

      <div className="relative">
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_40px_rgba(120,119,198,0.3)] transform transition-all duration-700 group-hover:scale-105">
          <div className="absolute inset-0 border-4 border-white/20 rounded-full z-20 transition-all duration-700 group-hover:border-white/40 group-hover:scale-105" />
          
          {/* Optimized overlay effects - disabled on mobile */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-10 transition-opacity duration-700 group-hover:opacity-0 hidden sm:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 via-transparent to-blue-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 hidden sm:block" />
          
          <img
            src="/photo.jpg"
            alt="Fernando Gamba - Senior AI and Software Engineer"
            className="w-full h-full object-cover object-[center_28%] transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
            loading="lazy"
            onError={(e) => {
              // Fallback if photo.jpg doesn't exist, try Photo.png
              if (e.target.src !== '/Photo.png') {
                e.target.src = '/Photo.png';
              }
            }}
          />

          {/* Advanced hover effects - desktop only */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20 hidden sm:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/10 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000 delay-100" />
            <div className="absolute inset-0 rounded-full border-8 border-white/10 scale-0 group-hover:scale-100 transition-transform duration-700 animate-pulse-slow" />
          </div>
        </div>
      </div>
    </div>
  </div>
));

const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration={1300} className="relative group">
    <div className="relative z-10 bg-gray-900/50 backdrop-blur-lg rounded-2xl p-6 border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 transition-transform group-hover:rotate-6">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <span 
          className="text-4xl font-bold text-white"
          data-aos="fade-up-left"
          data-aos-duration="1500"
          data-aos-anchor-placement="top-bottom"
        >
          {value}
        </span>
      </div>

      <div>
        <p 
          className="text-sm uppercase tracking-wider text-gray-300 mb-2"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-anchor-placement="top-bottom"
        >
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p 
            className="text-xs text-gray-400"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-anchor-placement="top-bottom"
          >
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

// Experience Accordion Component with Professional Design
const ExperienceItem = memo(({ title, company, period, achievements, index, isOpen, onToggle }) => {
  // Determine icon based on title
  const getIcon = () => {
    if (title.toLowerCase().includes('lead') || title.toLowerCase().includes('manager')) {
      return <Briefcase className="w-5 h-5" />;
    } else if (title.toLowerCase().includes('devops') || title.toLowerCase().includes('sre') || title.toLowerCase().includes('platform')) {
      return <Zap className="w-5 h-5" />;
    } else if (title.toLowerCase().includes('engineer')) {
      return <Code className="w-5 h-5" />;
    }
    return <Briefcase className="w-5 h-5" />;
  };

  return (
    <div 
      className="group relative bg-gradient-to-br from-white/5 via-white/5 to-white/3 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl hover:shadow-indigo-500/10"
      data-aos="fade-up"
      data-aos-duration={`${1200 + (index * 100)}`}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-300"></div>
      
      {/* Left border accent */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></div>
      
      <button
        onClick={onToggle}
        className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/5 transition-all duration-300 relative z-10"
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          {/* Icon */}
          <div className="flex-shrink-0 mt-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-300">
              {getIcon()}
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
                  {title}
                </h4>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <Building2 className="w-4 h-4" />
                    <p className="text-sm font-medium">{company}</p>
                  </div>
                </div>
              </div>
              
              {/* Period Badge */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-xs font-medium text-indigo-300 whitespace-nowrap">{period}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Chevron Icon */}
        <div className="ml-4 flex-shrink-0">
          <div className={`w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-180 bg-indigo-500/10 border-indigo-500/20' : 'group-hover:bg-white/10'}`}>
            <ChevronDown className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-indigo-400' : 'text-gray-400'}`} />
          </div>
        </div>
      </button>
      
      {/* Expanded Content */}
      {isOpen && (
        <div 
          data-expanded-content
          className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 border-t border-white/10 relative z-10 animate-in slide-in-from-top-2 duration-300"
        >
          <div className="mt-4 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-5 flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <h5 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Key Achievements</h5>
            </div>
            <ul className="space-y-3 flex-1">
              {achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-3 group/item">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400/70 group-hover/item:text-indigo-400 transition-colors duration-200" />
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 group-hover/item:text-gray-200 transition-colors duration-200">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
});

// Image Carousel Component
const ImageCarousel = memo(({ images, currentIndex, onNext, onPrevious, onDotClick }) => {
  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url(${images[0]})`,
          filter: 'blur(0px) brightness(0.75)',
          height: '100%',
          width: '100%',
          objectFit: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" style={{ height: '100%', width: '100%' }}>
      {/* Carousel Images - Fixed Height Container */}
      <div className="relative w-full h-full overflow-hidden" style={{ height: '100%', width: '100%' }}>
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(0px) brightness(0.75)',
              height: '100%',
              width: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={onPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => onDotClick(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-indigo-400 w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// Experience Detail Card - Simplified card style (not modal)
const ExperienceDetailCard = memo(({ experience, position }) => {
  if (!experience) return null;

  return (
    <div 
      className="w-[700px] max-w-[90vw] bg-[#030014] backdrop-blur-xl rounded-xl border border-white/30 shadow-2xl p-6 animate-card-enter"
            style={{
        position: 'fixed',
        top: position?.top || '50%',
        left: position?.left || 'auto',
        right: position?.right || 'auto',
        transform: position?.transform || 'translateY(-50%)',
        zIndex: 50,
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)'
      }}
      onMouseEnter={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-white/10">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">
                {experience.title}
              </h3>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#a855f7]/60" />
              <p className="text-sm font-semibold text-gray-300">
                {experience.company}
              </p>
            </div>
            {experience.location && (
              <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#a855f7]/70" />
                {experience.location}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#a855f7]/20 border border-[#a855f7]/30 flex-shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#a855f7]" />
            <span className="text-xs font-semibold text-[#a855f7] whitespace-nowrap">{experience.period}</span>
          </div>
            </div>
          </div>

      {/* Achievements Section */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-[#a855f7]" />
              <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wide">Key Achievements</h4>
            </div>
        <ul className="space-y-2.5 max-h-[300px] overflow-y-auto custom-scrollbar">
              {experience.achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-2.5 group/item p-2 rounded-lg hover:bg-white/5 transition-colors duration-200">
                  <div className="flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#a855f7] group-hover/item:text-[#a855f7] transition-colors duration-200" />
                  </div>
              <p className="text-sm text-gray-300 leading-relaxed flex-1 group-hover/item:text-white transition-colors duration-200">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </div>

      {/* Tech Stack Section */}
          {experience.techStack && experience.techStack.length > 0 && (
        <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 mb-3">
            <Code className="w-4 h-4 text-[#a855f7]" />
                <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wide">Tech Stack</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {experience.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                className="px-2.5 py-1 rounded-md bg-[#a855f7]/20 border border-[#a855f7]/30 text-xs text-[#a855f7] font-medium backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
    </div>
  );
});

// Timeline Component - Updated to match image style
const TimelineItem = memo(({ experience, index, onMouseEnter, onMouseLeave, isLast }) => {
  // Extract year from period (e.g., "Aug 2024 – Nov 2025" -> "2024")
  const getYear = () => {
    const yearMatch = experience.period.match(/\d{4}/);
    return yearMatch ? yearMatch[0] : '';
  };

  const year = getYear();
  const isEven = index % 2 === 0; // Alternate left/right positioning

  // Get icon based on company/role - Professional icon mapping
  const getCompanyIcon = () => {
    const title = experience.title.toLowerCase();
    const company = experience.company.toLowerCase();
    
    if (title.includes('qa') || title.includes('quality')) {
      return <CheckCircle2 className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('ai') || title.includes('data engineer')) {
      return <Brain className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('cloud') || title.includes('infrastructure')) {
      return <Cloud className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('project') || title.includes('lead')) {
      return <Target className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('full-stack') || title.includes('full stack') || title.includes('e-commerce')) {
      return <Layers className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('backend')) {
      return <Server className="w-7 h-7 text-[#a855f7]" />;
    }
    if (title.includes('freelance') || title.includes('web developer')) {
      return <Monitor className="w-7 h-7 text-[#a855f7]" />;
    }
    return <Briefcase className="w-7 h-7 text-[#a855f7]" />;
  };

  return (
    <div className="relative flex items-start mb-8">
      {/* Timeline Line - Centered vertical line with professional styling */}
      {!isLast && (
        <div className="absolute left-1/2 top-16 bottom-0 transform -translate-x-1/2 z-0">
          {/* Glow effect */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-gradient-to-b from-[#a855f7]/20 via-[#a855f7]/15 to-transparent blur-sm"></div>
          {/* Main line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#a855f7]/70 via-[#a855f7]/60 to-[#a855f7]/40"></div>
          {/* Inner highlight */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-white/30 via-[#a855f7]/50 to-transparent"></div>
        </div>
      )}
      
      {/* Company Image - Rectangular image centered on timeline */}
      <div className="absolute left-1/2 top-2 transform -translate-x-1/2 z-10 w-36 h-20 flex items-center justify-center">
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-lg bg-[#a855f7]/20 blur-md"></div>
        {/* Shadow ring */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#a855f7]/30 to-[#6366f1]/20 shadow-[0_0_20px_rgba(168,85,247,0.3)]"></div>
        {/* Main image container */}
        <div className="relative w-36 h-20 rounded-lg bg-white shadow-xl overflow-hidden border-2 border-[#a855f7]/60">
          {/* Company image */}
          {experience.images && experience.images.length > 0 ? (
            <img 
              src={experience.images[0]} 
              alt={experience.company}
              className="w-full h-full object-contain object-left-top bg-white"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#a855f7]/20 to-[#6366f1]/20">
              {getCompanyIcon()}
            </div>
          )}
            </div>
          </div>
          
      {/* Card - Alternating left/right */}
      <div className={`w-[calc(50%-6.5rem)] ${isEven ? 'mr-auto pr-8' : 'ml-auto pl-8'}`}>
        <button
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="group w-full bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 shadow-lg p-4 text-left hover:shadow-2xl hover:shadow-[#a855f7]/30 hover:border-[#a855f7]/50 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 relative overflow-hidden"
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#a855f7]/0 via-[#a855f7]/0 to-[#a855f7]/0 group-hover:from-[#a855f7]/5 group-hover:via-[#a855f7]/3 group-hover:to-[#a855f7]/5 transition-all duration-500 rounded-xl"></div>
          
          <div className="relative z-10">
            <div className="space-y-1.5">
              {/* Title */}
              <h4 className="text-base font-bold text-white leading-tight group-hover:text-[#a855f7] transition-colors duration-300">
              {experience.title}
            </h4>
              
              {/* Company and Working Period - Same row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#a855f7]/60" />
                  <p className="text-xs font-semibold text-gray-300">
                {experience.company}
                  </p>
                </div>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                  isEven 
                    ? 'bg-[#a855f7]/20 text-[#a855f7]' 
                    : 'bg-[#6366f1]/20 text-[#6366f1]'
                }`}>
                  <Calendar className="w-3 h-3" />
                  <span>{experience.period}</span>
              </div>
            </div>
          </div>
        </div>
      </button>
      </div>
    </div>
  );
});

const AboutPage = () => {
  // Memoized calculations
  const { totalProjects, totalCertificates, YearExperience } = useMemo(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    
    const startDate = new Date("2007-01-01"); // Freelance web development from 2007; 19+ years
    const today = new Date();
    const experience = today.getFullYear() - startDate.getFullYear() -
      (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);

    return {
      totalProjects: storedProjects.length,
      totalCertificates: certificateList.length,
      YearExperience: experience
    };
  }, []);

  // Experience data with background images (can be single image or array for carousel)
  const experiences = useMemo(() => [
    {
      title: "Software QA Engineer — Engineering Quality & Code Review",
      company: "AAK Science",
      period: "March 2026 – Present",
      location: "California, USA · Remote",
      techStack: ["Python", "React.js", "TypeScript", "JavaScript", "Code Review", "Software Testing", "Quality Assurance"],
      achievements: [
        "Perform frontend and backend quality assurance for a digital investment platform connecting startups with investment funds.",
        "Review pull requests across Python, React, and TypeScript applications, assessing implementation correctness, integration quality, and maintainability.",
        "Identify functional defects, software regressions, and inconsistencies between technical implementations and business requirements.",
        "Collaborate with engineering teams to improve application reliability, software quality, and product delivery."
      ]
    },
    {
      title: "Senior AI & Data Engineer / Technical Lead",
      company: "Druid Learning",
      period: "December 2025 – November 2026",
      location: "Remote",
      techStack: ["Python", "FastAPI", "LiteLLM", "LLMs", "RAG", "Semantic Search", "Gemini", "Claude", "NVIDIA Cosmos", "FLUX", "Wan", "CogVideoX", "PostgreSQL", "Supabase", "React.js", "Docker", "AWS", "Google Cloud Run", "Vercel"],
      achievements: [
        "Architected and implemented a centralized multi-provider AI gateway using Python, FastAPI, and LiteLLM, providing unified model access, intelligent routing, API key management, usage metering, cost tracking, and rate limiting.",
        "Designed AI-powered data processing pipelines for educational and scientific research applications, integrating LLMs, Retrieval-Augmented Generation, semantic search, and automated metadata extraction.",
        "Enhanced scientific metadata extraction and standardization workflows for the Netherlands Cancer Institute (NKI), improving treatment classification, sample-level annotations, and data consistency.",
        "Enhanced an AI-powered educational content generation platform integrating Gemini, Claude, and document retrieval workflows.",
        "Developed LLM cost optimization strategies through intelligent model selection, context optimization, caching, and cost-quality trade-off analysis.",
        "Evaluated and deployed multimodal AI models, including NVIDIA Cosmos, FLUX, Wan, and CogVideoX, assessing inference performance, output quality, GPU requirements, and infrastructure costs.",
        "Designed and deployed cloud-native applications using Python, FastAPI, React, PostgreSQL, Supabase, Docker, AWS, Google Cloud Run, and Vercel.",
        "Led technical initiatives from architecture design and technology evaluation through implementation and deployment, collaborating directly with the CTO, enterprise clients, and business stakeholders."
      ]
    },
    {
      title: "Technical Project Manager & Software Engineering Lead",
      company: "Worldsource Wealth Management",
      period: "September 2025 – March 2026",
      location: "Vancouver, Canada · Remote",
      techStack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "REST APIs", "AWS", "Docker", "CI/CD", "Software Architecture"],
      achievements: [
        "Led technical planning and engineering coordination for the modernization and migration of a financial services platform.",
        "Contributed to backend architecture and service development using Python, FastAPI, and Node.js, including REST API design, PostgreSQL data modeling, and system integrations.",
        "Coordinated containerized application deployments and cloud infrastructure workflows using AWS, Docker, and CI/CD pipelines.",
        "Translated complex financial business requirements into technical specifications, architectural decisions, and implementation strategies.",
        "Managed technical dependencies and coordinated software delivery in collaboration with developers and business stakeholders."
      ]
    },
    {
      title: "Technical Project Lead — Cloud Infrastructure & Digital Platforms",
      company: "EHS Leaders",
      period: "June 2025 – October 2025",
      location: "Los Angeles, California, USA · Remote · Part-time",
      techStack: ["Python", "Node.js", "REST APIs", "AWS", "Docker", "GitHub Actions", "CI/CD", "Infrastructure Automation"],
      achievements: [
        "Coordinated software engineering, cloud infrastructure, and technical delivery initiatives across multiple digital business platforms.",
        "Contributed to backend services, business process automation, and third-party API integrations using Python and Node.js.",
        "Supported AWS infrastructure management, containerized deployments, and CI/CD automation using Docker and GitHub Actions.",
        "Translated stakeholder requirements into technical implementation plans while supporting infrastructure automation and application reliability."
      ]
    },
    {
      title: "AI Engineering Lead & Technical Project Manager",
      company: "VoilaVoice",
      period: "March 2025 – May 2025",
      location: "Argentina · Remote · Part-time",
      techStack: ["Python", "FastAPI", "LangChain", "LangGraph", "LLMs", "Agentic AI", "Generative AI", "FFmpeg", "AWS", "Docker"],
      achievements: [
        "Contributed to the architecture and development of a generative AI platform designed to transform text documents into video content.",
        "Supported AI backend services using Python and FastAPI, integrating document processing, LLM services, and multimedia generation components.",
        "Contributed to agentic workflow orchestration using LangChain and LangGraph, connecting language models with automated content generation pipelines.",
        "Designed integration approaches for FFmpeg-based multimedia processing and automated video generation.",
        "Coordinated architectural decisions, technology evaluation, and AWS-based deployment activities, balancing scalability, performance, and infrastructure costs."
      ]
    },
    {
      title: "Data Engineer & AI Application Developer",
      company: "Gravitate",
      period: "August 2024 – November 2025",
      location: "Contract",
      techStack: ["Python", "SQL", "GPT-3", "ETL Pipelines", "Data Modeling", "Data Transformation", "REST APIs", "React.js", "Web Scraping", "Cloud Storage", "Data Analytics"],
      achievements: [
        "Designed and maintained Python-based ETL pipelines integrating web scraping, external APIs, and cloud storage for off-market real estate data.",
        "Developed scalable data ingestion, transformation, and integration workflows supporting real-time property listing updates.",
        "Designed data models and SQL/Python transformation pipelines that improved deal discovery accuracy by 25% and accelerated reporting by 40%.",
        "Developed data infrastructure supporting GPT-3-powered real estate assistants, automated investment analysis, and natural language query processing.",
        "Implemented backend computation services and interactive React applications providing real-time ROI and cash flow insights.",
        "Developed analytics dashboards and agent performance scoring models to support data-driven investment decisions."
      ]
    },
    {
      title: "Senior Full-Stack & E-commerce Engineer",
      company: "Ashleigh & Burwood",
      period: "November 2023 – March 2025",
      location: "United Kingdom · Remote · Part-time",
      techStack: ["PHP", "JavaScript", "TypeScript", "React.js", "WordPress", "WooCommerce", "Shopify"],
      achievements: [
        "Developed and maintained custom frontend and backend functionality supporting international e-commerce operations.",
        "Supported the modernization and migration of an existing WooCommerce platform to Shopify, including website content and digital assets.",
        "Diagnosed and resolved critical application defects, improving platform stability and reliability.",
        "Delivered technical solutions aligned with evolving business requirements and e-commerce operations."
      ]
    },
    {
      title: "Technical Project Manager",
      company: "Band of Coders",
      period: "January 2023 – October 2023",
      location: "Argentina · Remote · Contract",
      techStack: ["Python", "FastAPI", "Node.js", "JavaScript", "PostgreSQL", "REST APIs", "AWS", "Docker", "CI/CD", "Software Architecture"],
      achievements: [
        "Led technical planning, software architecture, and engineering initiatives focused on scalable backend systems and cloud-based applications.",
        "Oversaw backend service development using Python, FastAPI, and Node.js, emphasizing performance, maintainability, and application reliability.",
        "Defined technical roadmaps, evaluated technologies, and established software engineering best practices.",
        "Guided engineering activities involving REST APIs, database architecture, system integrations, and application modernization.",
        "Coordinated technical delivery, code quality, infrastructure optimization, and deployment processes in collaboration with business stakeholders."
      ]
    },
    {
      title: "Backend & Cloud Software Engineer",
      company: "Gapp Group",
      period: "February 2022 – December 2022",
      location: "Argentina · Remote · Part-time",
      techStack: ["Python", "AWS", "SQL", "REST APIs", "CRM Integration", "Data Processing", "Backend Architecture"],
      achievements: [
        "Designed and developed Python-based backend services supporting CRM integrations, customer management workflows, and business process automation.",
        "Implemented REST APIs and automated data processing workflows connecting internal applications with third-party platforms.",
        "Supported AWS-based application infrastructure, cloud deployments, and backend architecture improvements.",
        "Delivered maintainable technical solutions aligned with organizational requirements and operational processes."
      ]
    },
    {
      title: "Backend Team Lead",
      company: "Santex",
      period: "October 2021 – January 2023",
      location: "Argentina · Remote · Full-time",
      techStack: ["Node.js", "JavaScript", "PHP", "REST APIs", "React.js", "WordPress", "Google Cloud", "Google Analytics"],
      achievements: [
        "Led backend engineering for a corporate web platform featuring an AI-powered chatbot.",
        "Designed and implemented REST APIs supporting chatbot functionality, structured content delivery, and frontend integration.",
        "Coordinated backend architecture, technical planning, implementation activities, and third-party system integrations.",
        "Developed analytics functionality using Google Analytics and supported cloud-based application components.",
        "Collaborated with cross-functional engineering teams to resolve technical challenges and support reliable software delivery."
      ]
    },
    {
      title: "Backend Software Engineer",
      company: "Xoor",
      period: "March 2021 – October 2021",
      location: "Argentina · Remote",
      techStack: ["Node.js", "JavaScript"],
      achievements: [
        "Developed and maintained backend services for a university management system using Node.js and JavaScript.",
        "Implemented backend business logic and application functionality based on organizational requirements.",
        "Diagnosed and resolved technical issues, supporting application reliability and maintainability."
      ]
    },
    {
      title: "Full-Stack & Cloud Software Engineer",
      company: "AccelOne",
      period: "January 2019 – February 2021",
      location: "Seattle, Washington, USA",
      techStack: ["AWS", "Firebase", "MySQL", "JavaScript", "PHP", "WordPress"],
      achievements: [
        "Contributed to the development of Parachute App, a healthcare application supporting postoperative medication management.",
        "Developed backend functionality, mobile-oriented interfaces, and administrative features for patient medication tracking and physician adjustments.",
        "Developed and maintained database-driven application logic within an AWS-hosted environment, supporting application reliability and ongoing maintenance."
      ]
    },
    {
      title: "Full-Stack Software Developer",
      company: "United Virtualities",
      period: "July 2018 – January 2019",
      location: "Palermo, Argentina · Part-time",
      techStack: ["JavaScript", "PHP", "MySQL", "WordPress", "jQuery", "Advanced Custom Fields (ACF)"],
      achievements: [
        "Developed custom web application functionality for international clients, including the Recording Industry Association of America (RIAA) and GCSG.",
        "Implemented database-driven functionality, structured content management, and custom frontend and backend application features."
      ]
    },
    {
      title: "Technical Project Lead & Infrastructure Engineer",
      company: "HeadsUp Marketing",
      period: "January 2014 – January 2019",
      location: "Atlanta, Georgia, USA · Part-time",
      techStack: ["JavaScript", "PHP", "MySQL", "WordPress", "Server Administration", "Application Security"],
      achievements: [
        "Managed technical projects throughout the software development lifecycle, from requirements analysis and implementation planning to development, deployment, and maintenance.",
        "Developed custom web applications, plugins, and business-specific solutions across education, retail, marketing, and other industries.",
        "Managed server infrastructure, application maintenance, software quality assurance, and website security incident recovery.",
        "Collaborated directly with international clients to define technical requirements, establish project scope, and manage delivery expectations."
      ]
    },
    {
      title: "Freelance Software Engineer & Project Manager",
      company: "Upwork",
      period: "January 2013 – January 2018",
      location: "International Clients · Freelance",
      techStack: ["JavaScript", "PHP", "MySQL", "WordPress", "WooCommerce", "jQuery"],
      achievements: [
        "Successfully completed more than 100 software development projects and accumulated over 3,000 billable hours with international clients.",
        "Developed custom web applications, backend services, e-commerce platforms, and business-specific software solutions.",
        "Managed end-to-end project delivery, including requirements analysis, development, testing, deployment, and client communication.",
        "Resolved critical application defects and security incidents for clients across the United States, United Kingdom, Spain, and Israel."
      ]
    },
    {
      title: "Freelance Web Developer",
      company: "Independent Projects",
      period: "2007 – 2012",
      location: "Santa Fe, Argentina · Freelance",
      techStack: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
      achievements: [
        "Designed, developed, and maintained websites and database-driven web applications using PHP, JavaScript, HTML, CSS, and MySQL.",
        "Managed client requirements, frontend and backend implementation, database integration, deployment, and ongoing technical support.",
        "Combined professional software development with academic studies in Informatics Engineering."
      ]
    },
  ].map((role) => ({
    ...role,
    ...(companyImages[role.company] ? { images: [companyImages[role.company]] } : {}),
  })), []);

  // Modal state for experience details
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExperienceIndex, setSelectedExperienceIndex] = useState(0);
  const [modalPosition, setModalPosition] = useState({ top: '50%', left: '32px', right: 'auto', transform: 'translateY(-50%)' });
  const cardRefs = useRef(experiences.map(() => React.createRef()));
  const hideCardTimeoutRef = useRef(null);

  // Calculate minimum height needed to display all companies in timeline
  // Header: ~68px (mb-6 + h4 + p) + Padding: ~48px (p-5 sm:p-6) + Items: 9 × ~60px + Gaps: 8 × 32px + Extra bottom space
  // Maximum 9 items without scrollbar, more than 9 will show scrollbar
  const minHeightForAllCompanies = useMemo(() => {
    const headerHeight = 68; // mb-6 (24px) + h4 (28px) + p (16px)
    const paddingHeight = 48; // p-5 sm:p-6 top and bottom
    const itemHeight = 60; // Each timeline item approximate height (reduced for compact design)
    const gapHeight = 32; // mb-8 (2rem = 32px)
    const extraBottomSpace = 8; // Extra space at bottom to ensure last item is fully visible
    const maxItemsWithoutScroll = 9; // Maximum items to display without scrollbar
    const itemsToCalculate = Math.min(experiences.length, maxItemsWithoutScroll);
    const totalItemsHeight = itemsToCalculate * itemHeight;
    const totalGapsHeight = (itemsToCalculate - 1) * gapHeight;
    return headerHeight + paddingHeight + totalItemsHeight + totalGapsHeight + extraBottomSpace;
  }, [experiences.length]);

  // Hide card on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isModalOpen) {
        // Clear any pending hide timeout
        if (hideCardTimeoutRef.current) {
          clearTimeout(hideCardTimeoutRef.current);
          hideCardTimeoutRef.current = null;
        }
        // Hide the card immediately when scrolling
        setIsModalOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isModalOpen]);

  // Optimized AOS initialization
  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false, 
      });
    };

    initAOS();
    
    // Debounced resize handler
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Memoized stats data
  const statsData = useMemo(() => [
    {
      icon: Code,
      color: "from-[#6366f1] to-[#a855f7]",
      value: totalProjects,
      label: "Total Projects",
      description: "Software projects delivered across clients",
      animation: "fade-right",
    },
    {
      icon: Award,
      color: "from-[#a855f7] to-[#6366f1]",
      value: totalCertificates,
      label: "Certificates",
      description: "HackerRank role certifications",
      animation: "fade-up",
    },
    {
      icon: Globe,
      color: "from-[#6366f1] to-[#a855f7]",
      value: YearExperience,
      label: "Years of Experience",
      description: "Years of professional experience",
      animation: "fade-left",
    },
  ], [totalProjects, totalCertificates, YearExperience]);

  return (
    <div
      className="h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm-mt-0" 
      id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div data-aos="fade-right" data-aos-duration="1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Europa 7436, Santa Fe, Santa Fe, Argentina · +54 342 443-7342</span>
              </div>
              
            </div>
            
            <div className="space-y-4">
              <p 
                className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed text-justify"
                data-aos="fade-right"
                data-aos-duration="1500"
              >
                Informatics Engineer and Senior Software Engineer with 19+ years of experience across backend engineering, applied artificial intelligence, data engineering, software architecture, cloud infrastructure, and technical leadership.
              </p>
              
              <p 
                className="text-base sm:text-lg text-gray-400 leading-relaxed text-justify"
                data-aos="fade-right"
                data-aos-duration="1600"
              >
                Specialized in designing and implementing <span className="text-purple-400">LLM-powered applications</span>, Retrieval-Augmented Generation (RAG) pipelines, agentic AI workflows, multi-provider AI gateways, scalable backend services, and automated data processing systems. I combine hands-on engineering with architectural ownership, technology strategy, and technical project leadership for international enterprises, startups, and cross-functional teams.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start" data-aos="fade-up" data-aos-duration="1400">
              {[
                "AI Engineering",
                "LLM Applications",
                "Backend & APIs",
                "Data Engineering",
                "Cloud & DevOps",
                "Engineering Leadership",
                "Software Architecture",
                "Cost Optimization",
                "Quality & Security",
              ].map((item) => (
                <span key={item} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                  {item}
                </span>
              ))}
            </div>

               {/* Quote Section */}
      <div 
        className="relative bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#a855f7]/5 border border-gradient-to-r border-[#6366f1]/30 rounded-2xl p-4 my-6 backdrop-blur-md shadow-2xl overflow-hidden"
        data-aos="fade-up"
        data-aos-duration="1700"
      >
        {/* Floating orbs background */}
        <div className="absolute top-2 right-4 w-16 h-16 bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/20 rounded-full blur-xl"></div>
        <div className="absolute -bottom-4 -left-2 w-12 h-12 bg-gradient-to-r from-[#a855f7]/20 to-[#6366f1]/20 rounded-full blur-lg"></div>
        
        {/* Quote icon */}
        <div className="absolute top-3 left-4 text-[#6366f1] opacity-30">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
          </svg>
        </div>
        
        <blockquote className="text-gray-300 text-center lg:text-left italic font-medium text-sm relative z-10 pl-6">
          "Available for international remote opportunities with flexible time zone coverage."
        </blockquote>
      </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-4 lg:px-0 w-full">
              <a href="/Fernando-Gamba.pdf" download="Fernando-Gamba.pdf" className="w-full lg:w-auto">
              <button 
                data-aos="fade-up"
                data-aos-duration="800"
                className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center lg:justify-start gap-2 shadow-lg hover:shadow-xl "
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> Download CV
              </button>
              </a>
              <a href="#Portofolio" className="w-full lg:w-auto">
              <button 
                data-aos="fade-up"
                data-aos-duration="1000"
                className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg border border-[#a855f7]/50 text-[#a855f7] font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center lg:justify-start gap-2 hover:bg-[#a855f7]/10 "
              >
                <Code className="w-4 h-4 sm:w-5 sm:h-5" /> View Projects
              </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>

        {/* Professional Experience Section */}
        <div className="mt-24 space-y-16">
          <div className="text-center space-y-4" data-aos="fade-up" data-aos-duration="1000">
            <div className="inline-flex items-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-indigo-500/50 to-indigo-500"></div>
              <div className="p-3 rounded-full bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/20 border border-[#a855f7]/30">
                <Briefcase className="w-6 h-6 text-[#a855f7]" />
              </div>
              <div className="h-px w-16 bg-gradient-to-l from-transparent via-purple-500/50 to-purple-500"></div>
            </div>
            <h3 
              className="text-[32px] sm:text-[44px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] tracking-tight"
            >
              Professional Experience
            </h3>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              Backend, applied AI, data engineering, architecture, and technical leadership since 2007
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
            {[
              "Architected a multi-provider AI gateway with Python, FastAPI, and LiteLLM for routing, key management, metering, cost tracking, and rate limiting.",
              "Improved scientific metadata workflows for the Netherlands Cancer Institute, including treatment classification and sample-level annotations.",
              "Built LLM applications, RAG pipelines, and agentic workflows, and evaluated multimodal models and GPU infrastructure.",
              "Improved real estate deal discovery accuracy by 25% and accelerated reporting by 40%.",
              "Completed 100+ freelance projects and more than 3,000 billable hours with international clients.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <CheckCircle2 className="w-4 h-4 text-[#a855f7] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          {/* Timeline Layout - Full width, centered */}
          <div className="relative max-w-6xl mx-auto px-4 sm:px-8" data-aos="fade-up" data-aos-duration="1000">
            <div className="relative">
              {/* Timeline Items */}
              <div className="relative space-y-0 pt-4">
                {experiences.map((exp, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div key={index} ref={cardRefs.current[index]}>
                    <TimelineItem
                      experience={exp}
                      index={index}
                        onMouseEnter={() => {
                          // Clear any pending hide timeout
                          if (hideCardTimeoutRef.current) {
                            clearTimeout(hideCardTimeoutRef.current);
                            hideCardTimeoutRef.current = null;
                          }
                          
                          setSelectedExperienceIndex(index);
                          setIsModalOpen(true);
                          // Position card 10px from button horizontally
                          // Card start point should align with button start point in Y axis
                          setTimeout(() => {
                            if (cardRefs.current[index]?.current) {
                              // Find the button element within the ref
                              const wrapper = cardRefs.current[index].current;
                              const button = wrapper.querySelector('button');
                              if (!button) return;
                              
                              const rect = button.getBoundingClientRect();
                              const modalWidth = 700;
                              const gap = 30; // 30px gap from button
                              
                              let left, right;
                              if (isEven) {
                                // Left side button: card appears 10px from button's right side
                                left = `${rect.right + gap}px`;
                                right = 'auto';
                              } else {
                                // Right side button: card appears 10px from button's left side
                                // Card's right edge should be 10px from button's left edge
                                left = `${rect.left - modalWidth - gap}px`;
                                right = 'auto';
                              }
                              
                              // Card top should align with button top (start point in Y)
                              const top = `${rect.top}px`;
                              
                              setModalPosition({ top, left, right, transform: 'translateY(0)' });
                            }
                          }, 0);
                        }}
                        onMouseLeave={() => {
                          // Delay hiding the card by 0.5 seconds
                          hideCardTimeoutRef.current = setTimeout(() => {
                            setIsModalOpen(false);
                            hideCardTimeoutRef.current = null;
                          }, 500);
                        }}
                      isLast={index === experiences.length - 1}
                    />
                    </div>
                  );
                })}
                </div>
              </div>
            </div>
            
          {/* Experience Details Card - Shows on hover */}
          {isModalOpen && (
            <div
              onMouseEnter={() => {
                // Clear any pending hide timeout when hovering over card
                if (hideCardTimeoutRef.current) {
                  clearTimeout(hideCardTimeoutRef.current);
                  hideCardTimeoutRef.current = null;
                }
                setIsModalOpen(true);
              }}
              onMouseLeave={() => {
                // Delay hiding the card by 0.5 seconds
                hideCardTimeoutRef.current = setTimeout(() => {
                  setIsModalOpen(false);
                  hideCardTimeoutRef.current = null;
                }, 500);
              }}
            >
              <ExperienceDetailCard 
                experience={experiences[selectedExperienceIndex]} 
                position={modalPosition}
              />
              </div>
          )}

          {/* Education & Certifications Section */}
          <div className="mt-16 space-y-8">
            <div className="text-center space-y-4" data-aos="fade-up" data-aos-duration="1000">
              <div className="inline-flex items-center gap-4">
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-indigo-500/50 to-indigo-500"></div>
                <div className="p-3 rounded-full bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/20 border border-[#a855f7]/30">
                  <Award className="w-6 h-6 text-[#a855f7]" />
                </div>
                <div className="h-px w-16 bg-gradient-to-l from-transparent via-purple-500/50 to-purple-500"></div>
              </div>
              <h3 
                className="text-[32px] sm:text-[44px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] tracking-tight"
            >
              Education & Languages
            </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Education */}
              <div 
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
                data-aos="fade-right"
                data-aos-duration="1200"
              >
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <UserCheck className="w-6 h-6 text-indigo-400" />
                  Education
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-white font-medium">Degree in Informatics Engineering</p>
                    <p className="text-gray-400 text-sm">Universidad Nacional del Litoral</p>
                    <p className="text-gray-500 text-sm">Santa Fe, Argentina · 2006 – 2011</p>
                  </div>
                  {certificateList.map((certificate) => (
                    <div key={certificate.id}>
                      <p className="text-white font-medium">{certificate.title}</p>
                      <p className="text-gray-400 text-sm">{certificate.issuer}</p>
                      <p className="text-gray-500 text-sm">Earned {certificate.date}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div 
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
                data-aos="fade-left"
                data-aos-duration="1200"
              >
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Globe className="w-6 h-6 text-purple-400" />
                  Languages
                </h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-white font-medium">Spanish</p>
                    <p className="text-gray-400">Native</p>
                  </div>
                  <div>
                    <p className="text-white font-medium">English</p>
                    <p className="text-gray-400">Advanced Professional Proficiency — C1 (Self-assessed)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default memo(AboutPage);
