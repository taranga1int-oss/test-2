import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Trophy, Rocket, Users, Calendar } from "lucide-react";
import Head from "next/head";

export default function CaseCompetition() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FC8019] via-[#F05A28] to-[#FF3068] text-white font-sans">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          body, .font-sans {
            font-family: 'Poppins', sans-serif;
          }
        `}</style>
      </Head>

      {/* Hero Section */}
      <header className="sticky top-0 bg-[#FC8019]/90 backdrop-blur z-50 shadow-md">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-extrabold text-2xl">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
              alt="Swiggy Logo"
              className="w-8"
            />
            <span>Swiggy Challenge</span>
          </div>
          <ul className="hidden md:flex gap-8 font-semibold">
            <li><a href="#about">About</a></li>
            <li><a href="#timeline">Timeline</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#prizes">Prizes</a></li>
            <li><a href="#register">Register</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center text-center py-28 px-6" id="home">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold drop-shadow-xl"
        >
          🚀 Food Innovation Challenge 2025
        </motion.h1>
        <img
          src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
          alt="Delivery Rider"
          className="w-40 mt-6 animate-bounce"
        />
        <p className="mt-4 text-xl max-w-3xl">
          Reimagine the Future of Food Delivery in India. Identify problems, propose solutions, and win big with Swiggy! 🍕🍔🥗
        </p>
        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <a href="#register">
            <Button className="bg-white text-[#FC8019] text-lg px-8 py-6 rounded-2xl shadow-xl hover:scale-105">
              Register Now 🎯
            </Button>
          </a>
          <a href="#process">
            <Button className="border border-white text-white text-lg px-8 py-6 rounded-2xl hover:bg-white hover:text-[#FC8019]">
              Learn More
            </Button>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white text-black py-20 px-8 rounded-t-[3rem]">
        <h2 className="text-4xl font-bold text-center mb-8">What is the Competition?</h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
          alt="College Illustration"
          className="mx-auto w-32 mb-6"
        />
        <p className="max-w-4xl mx-auto text-center text-lg">
          Swiggy Campus Case Clash is India’s premier case competition for college students. From campus canteens to last-mile logistics, students identify the biggest gaps in food delivery and propose groundbreaking solutions. Winners receive **Cash Prizes**, **PPIs**, and exclusive mentorship from Swiggy’s leadership team. 🌟
        </p>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Competition Timeline 🗓️</h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/747/747310.png"
          alt="Timeline Illustration"
          className="mx-auto w-28 mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { date: "Till March 15, 2025", title: "Registration", desc: "Sign up and form your teams." },
            { date: "March 30, 2025", title: "Problem Submission", desc: "Submit your identified food delivery challenges." },
            { date: "April 5, 2025", title: "Top 5 Announcement", desc: "Expert panel shortlists top 5 problems." },
            { date: "April 20, 2025", title: "Grand Finale", desc: "Finalists present to Swiggy leadership." },
          ].map((item, i) => (
            <Card key={i} className="bg-white/10 text-white border-0 shadow-lg rounded-2xl">
              <CardContent className="flex flex-col items-center p-6">
                <Calendar className="w-10 h-10 mb-3" />
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm mb-2">{item.date}</p>
                <p className="text-center text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-8 bg-gradient-to-tr from-[#F05A28] to-[#FC8019]">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works 🎪</h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/706/706164.png"
          alt="Process Illustration"
          className="mx-auto w-28 mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: Sparkles, step: "1. Identify Problems", desc: "Spot challenges in India’s food delivery system: campuses, logistics, customer experience, or sustainability." },
            { icon: Users, step: "2. Submit", desc: "Present your problem statement backed with insights and data." },
            { icon: Rocket, step: "3. Shortlist", desc: "Top 5 impactful problems chosen by Swiggy experts." },
            { icon: Trophy, step: "4. Solve & Win", desc: "Build solutions, compete in the finale, and win prizes + PPIs." },
          ].map(({ icon: Icon, step, desc }, i) => (
            <Card key={i} className="bg-white/10 text-white border-0 shadow-lg rounded-2xl">
              <CardContent className="flex flex-col items-center p-6">
                <Icon className="w-12 h-12 mb-4" />
                <h3 className="font-bold text-lg mb-2">{step}</h3>
                <p className="text-center text-sm">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Prizes Section */}
      <section id="prizes" className="bg-[#FC8019] py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-10">Amazing Rewards Await 🎁</h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Prizes Illustration"
          className="mx-auto w-28 mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "🥇", title: "Winner", prize: "₹1,00,000", details: "+ PPI at Swiggy + Mentorship" },
            { icon: "🥈", title: "Runner-up", prize: "₹50,000", details: "+ PPI at Swiggy + Industry Connect" },
            { icon: "🥉", title: "Third Place", prize: "₹25,000", details: "+ Certificate + Swiggy Goodies" },
            { icon: "🎯", title: "Special Recognition", prize: "₹10,000", details: "+ Internship Opportunities" },
          ].map((item, i) => (
            <Card key={i} className="bg-white text-black rounded-2xl shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{item.title}</h3>
                <div className="text-3xl font-extrabold text-yellow-500 mb-2">{item.prize}</div>
                <p>{item.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Registration Section */}
      <section id="register" className="bg-gray-100 text-black py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-10">Join the Revolution 🌟</h2>
        <img
          src="https://cdn-icons-png.flaticon.com/512/747/747376.png"
          alt="Registration Illustration"
          className="mx-auto w-28 mb-10"
        />
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
          <form className="grid gap-6">
            <div>
              <label className="block font-semibold mb-2">Team Name *</label>
              <input type="text" required className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#FC8019]" placeholder="Enter your team name" />
            </div>
            <div>
              <label className="block font-semibold mb-2">Team Leader Name *</label>
              <input type="text" required className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#FC8019]" placeholder="Enter leader name" />
            </div>
            <div>
              <label className="block font-semibold mb-2">Email *</label>
              <input type="email" required className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#FC8019]" placeholder="Enter email" />
            </div>
            <div>
              <label className="block font-semibold mb-2">Phone *
