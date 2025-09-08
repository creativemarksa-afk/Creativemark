"use client";
import React, { useEffect, useRef, useState } from 'react';

// Advanced scroll animation hook (re-used from your page)
const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};

// Placeholder data for the blog post
const post = {
  title: "The Future of Digital Experiences: Beyond the Pixel",
  subtitle: "Exploring how AI, haptics, and responsive design are creating truly immersive user journeys.",
  author: "Alex Rivera",
  authorInitial: "AR",
  date: "September 7, 2025",
  readTime: "8 min read",
  imageUrl: "https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
  content: [
    {
      type: "paragraph",
      text: "The digital landscape is in a state of constant evolution. What was once a static, two-dimensional interface is rapidly transforming into a multi-sensory, dynamic experience. We are moving beyond the simple 'click and view' model to an era where interaction is intuitive, personal, and deeply engaging."
    },
    {
      type: "heading",
      text: "The Rise of Human-Centered AI"
    },
    {
      type: "paragraph",
      text: "AI is no longer a futuristic concept; it's an integrated part of modern design. By leveraging machine learning, we can build interfaces that anticipate user needs, personalize content in real-time, and create seamless journeys that feel almost telepathic. This isn't about replacing the human touch, but enhancing it with intelligence and efficiency. The goal is to make technology disappear into the background, allowing the user to focus on their goals, not the tool."
    },
    {
      type: "quote",
      text: "True innovation lies in creating solutions that feel less like a tool and more like an extension of the user's own mind.",
      author: "Jordan Chen, Lead Developer"
    },
    {
      type: "heading",
      text: "Designing for Haptics and Sound"
    },
    {
      type: "paragraph",
      text: "Beyond what we see, the future of experience design will be shaped by what we feel and hear. Haptic feedback can add a layer of realism to virtual environments, providing physical cues that confirm actions or alert users to important information. Similarly, sound design—from subtle interface clicks to immersive soundscapes—can evoke emotion and guide a user's attention in powerful ways. Combining these elements creates a richer, more memorable interaction."
    },
    {
      type: "list",
      items: [
        "**Multi-modal feedback:** Integrating sight, sound, and touch for a cohesive experience.",
        "**Contextual relevance:** Using haptics and audio to provide meaningful, non-intrusive feedback.",
        "**Accessibility:** Designing for all senses to ensure a more inclusive digital world."
      ]
    },
    {
      type: "paragraph",
      text: "Ultimately, the future of digital experiences isn't just about building faster or prettier websites. It’s about crafting environments that are as responsive, intuitive, and human as the people who use them. It's about designing a future where technology serves us, not the other way around."
    }
  ]
};

// Related Posts data
const relatedPosts = [
  {
    title: "Building Scalable Web Apps: A Guide for Startups",
    date: "August 28, 2025",
    link: "#"
  },
  {
    title: "The Power of Prototyping: From Idea to Reality",
    date: "August 15, 2025",
    link: "#"
  },
  {
    title: "How UX Research Drives Business Growth",
    date: "July 20, 2025",
    link: "#"
  }
];

// Reusable animated div wrapper
const AnimatedDiv = ({ children, isVisible, delay = 0 }) => (
  <div
    className={`transform transition-all duration-1500 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {children}
  </div>
);

// Blog Hero Section with parallax effect
const BlogHero = ({ post }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <header ref={ref} className="relative w-full h-[600px] sm:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Background Image with parallax effect */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out will-change-transform"
        style={{
          backgroundImage: `url(${post.imageUrl})`,
          transform: isVisible ? 'scale(1.05)' : 'scale(1)',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full text-center px-4 pb-16">
        <AnimatedDiv isVisible={isVisible}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
            {post.title}
          </h1>
        </AnimatedDiv>
        <AnimatedDiv isVisible={isVisible} delay={200}>
          <p className="text-lg sm:text-xl text-gray-300 mb-6 max-w-4xl mx-auto leading-relaxed font-light drop-shadow-lg">
            {post.subtitle}
          </p>
        </AnimatedDiv>
        <AnimatedDiv isVisible={isVisible} delay={400}>
          {/* Author & meta */}
          <div className="flex items-center justify-center space-x-4 text-white">
            <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
              {post.authorInitial}
            </div>
            <div>
              <p className="font-semibold text-white">{post.author}</p>
              <p className="text-sm font-medium text-gray-400">{post.date} • {post.readTime}</p>
            </div>
          </div>
        </AnimatedDiv>
      </div>
    </header>
  );
};

// Main Blog Content Section
const BlogContent = ({ post }) => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const renderContent = (item, index) => {
    switch (item.type) {
      case 'paragraph':
        return (
          <p key={index} className="text-lg text-gray-700 leading-relaxed mb-6 font-serif">
            {item.text}
          </p>
        );
      case 'heading':
        return (
          <h3 key={index} className="text-3xl sm:text-4xl font-black text-gray-900 mt-12 mb-6">
            {item.text}
          </h3>
        );
      case 'quote':
        return (
          <blockquote 
            key={index}
            className="border-l-4 border-green-500 pl-6 py-4 my-8 bg-green-50/50 rounded-r-lg"
          >
            <p className="text-xl italic text-gray-700">"{item.text}"</p>
            {item.author && (
              <footer className="mt-4 text-sm font-medium text-gray-500">— {item.author}</footer>
            )}
          </blockquote>
        );
      case 'list':
        return (
          <ul key={index} className="list-disc list-inside space-y-4 text-lg text-gray-700 ml-4 mb-6">
            {item.items.map((listItem, listIndex) => (
              <li key={listIndex}>
                <span className="font-bold">{listItem.split(':')[0]}:</span>
                <span className="text-gray-600"> {listItem.split(':')[1]}</span>
              </li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <section ref={ref} className="py-24 bg-white -mt-16 relative z-20 rounded-t-[4rem] sm:rounded-t-[6rem] shadow-2xl">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* This section now just holds the content, no image. The hero section handles the main visual. */}
        <AnimatedDiv isVisible={isVisible} delay={0}>
          {post.content.map(renderContent)}
        </AnimatedDiv>
      </div>
    </section>
  );
};

// Related Posts Section
const RelatedPosts = ({ posts }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-green-50/50 via-green-50/30 to-green-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div
          className={`text-center mb-16 transform transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            Read More
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore more of our insights and thought leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className={`group p-8 bg-white border border-gray-100 rounded-2xl transition-all duration-500 hover:shadow-[0_12px_24px_rgba(0,0,0,0.05)] hover:border-green-200 transform ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                {post.title}
              </h3>
              <p className="text-sm font-medium text-gray-500 mb-4">{post.date}</p>
              <a href={post.link} className="inline-flex items-center text-green-600 font-semibold group-hover:underline transition-colors duration-300">
                Read Article
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final CTA section (re-used from your page)
const CtaSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-40 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center px-4 sm:px-8 lg:px-16 relative z-10">
        <div
          className={`transform transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-tight">
            Ready to Launch
            <br />
            <span className="text-green-600">Your Business?</span>
          </h2>
          
          <p className="text-2xl text-gray-600 mb-16 max-w-4xl mx-auto leading-relaxed">
            Let's collaborate to transform your innovative ideas into a successful, 
            registered company with a strong brand identity and growth strategy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button className="group relative px-16 py-6 bg-gray-900 text-white rounded-full font-bold text-xl overflow-hidden transition-all duration-700 hover:scale-105 hover:shadow-[0_24px_48px_rgba(0,0,0,0.2)]">
              <span className="relative z-10 flex items-center">
                Start Your Business Today
                <svg className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </button>
            
            <button className="group px-16 py-6 border-2 border-gray-300 text-gray-700 rounded-full font-bold text-xl hover:border-green-500 hover:text-green-600 transition-all duration-500 hover:scale-105">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main component for the page
export default function BlogDetailsPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased font-sans">
      <BlogHero post={post} />
      <BlogContent post={post} />
      <RelatedPosts posts={relatedPosts} />
      <CtaSection />
    </div>
  );
}