import React from 'react';
import { Users, Target, Award, Heart, BookOpen, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Our School</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Building a foundation for lifelong learning and success through 
            quality education and community engagement.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-8">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To provide exceptional educational opportunities that empower students 
                to become confident, compassionate, and capable individuals who contribute 
                positively to society.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe in fostering a love for learning, encouraging critical thinking, 
                and developing strong character values in every student.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-8">
              <div className="flex items-center mb-4">
                <Target size={32} className="text-blue-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be a leading educational institution recognized for academic excellence, 
                innovative teaching methods, and the development of well-rounded individuals 
                prepared for the challenges of the 21st century.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide everything we do and shape the 
              character of our school community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen size={32} className="text-blue-600" />,
                title: "Excellence",
                description: "We strive for the highest standards in all aspects of education and student development."
              },
              {
                icon: <Heart size={32} className="text-red-600" />,
                title: "Compassion",
                description: "We foster empathy, kindness, and understanding among our students and staff."
              },
              {
                icon: <Users size={32} className="text-green-600" />,
                title: "Community",
                description: "We build strong relationships and create a supportive learning environment."
              },
              {
                icon: <Award size={32} className="text-purple-600" />,
                title: "Integrity",
                description: "We uphold honesty, responsibility, and ethical behavior in all our actions."
              },
              {
                icon: <Globe size={32} className="text-indigo-600" />,
                title: "Innovation",
                description: "We embrace new ideas and creative approaches to teaching and learning."
              },
              {
                icon: <Target size={32} className="text-orange-600" />,
                title: "Perseverance",
                description: "We encourage determination and resilience in the face of challenges."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our History</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A journey of growth, innovation, and commitment to educational excellence 
              spanning over two decades.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {[
                {
                  year: "1998",
                  title: "Foundation",
                  description: "Our school was established with a vision to provide quality education to the local community."
                },
                {
                  year: "2005",
                  title: "Expansion",
                  description: "We expanded our facilities and introduced new programs to meet growing student needs."
                },
                {
                  year: "2012",
                  title: "Innovation",
                  description: "We integrated modern technology and innovative teaching methods into our curriculum."
                },
                {
                  year: "2020",
                  title: "Digital Transformation",
                  description: "We successfully adapted to digital learning and enhanced our online capabilities."
                },
                {
                  year: "2024",
                  title: "Future Ready",
                  description: "Continuing our commitment to excellence and preparing students for tomorrow's challenges."
                }
              ].map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">By The Numbers</h2>
            <p className="text-xl text-blue-100">
              Our achievements and impact in numbers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Students" },
              { number: "50+", label: "Teachers" },
              { number: "25+", label: "Years" },
              { number: "95%", label: "Success Rate" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 