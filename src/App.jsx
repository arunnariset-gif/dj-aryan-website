import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Youtube, Mail, Phone, Calendar } from "lucide-react";

export default function DJPortfolio() {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white font-sans">

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,150,0.15),transparent_60%)]"
        />

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight z-10"
        >
          DJ ARYAN
        </motion.h1>

        <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl z-10">
          Indian DJ in Austin • Bollywood, Telugu, Tamil, Punjabi & Garba • Weddings • Celebrity Events • Cultural Celebrations
        </p>

        <Button className="mt-8 rounded-2xl px-8 py-6 text-lg z-10 shadow-2xl">
          Check Availability
        </Button>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-6 md:px-20 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold">About DJ Aryan</h2>
          <p className="mt-6 text-zinc-400 leading-relaxed">
            DJ Aryan is Austin's premier Indian DJ & MC specializing in Bollywood, Telugu, Tamil, Punjabi, and Gujarati Garba. With over 10 years of experience performing at celebrity shows, concerts, and private parties for actors, music directors, and singers, DJ Aryan delivers an unforgettable dance experience.
          </p>
        </div>
      </section>

      {/* STRENGTHS / FEATURES */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          Why Choose DJ Aryan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Latest & Trending Indian Music",
              description: "Bollywood, Telugu, Tamil, Punjabi, Gujarati Garba dance hits. Always fresh, energetic, and perfect for your event."
            },
            {
              title: "Live Dance Choreography",
              description: "DJ Aryan leads dance moves on the floor so guests can follow like Zumba. Packed dance floors guaranteed."
            },
            {
              title: "MC & Crowd Hype",
              description: "Professional MC skills to energize guests, announce key moments, and keep the celebration alive."
            },
            {
              title: "Celebrity Event Experience",
              description: "Performed for Indian actors, music directors, singers at concerts, private parties, and high-profile events."
            },
            {
              title: "High-End Sound & Lighting",
              description: "Top-grade sound equipment, professional lighting programming, LED walls & floors, fog machines, and projector screens."
            },
            {
              title: "Special Effects Packages",
              description: "Cold spark machines, dance-on-cloud effect, intelligent hall uplighting, fog, LED dance floors, projectors for unforgettable experiences."
            },
            {
              title: "Outdoor Baraat Specialist",
              description: "Mobile DJ vehicle with wireless sound system for groom welcome processions, bringing street-festival energy to your wedding."
            }
          ].map((item, i) => (
            <Card key={i} className="rounded-2xl bg-zinc-900 shadow-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 px-6 md:px-20 bg-zinc-950">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          Event Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1,2,3,4,5,6].map((item) => (
            <Card key={item} className="rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={`https://source.unsplash.com/600x600/?dj,party,indian&sig=${item}`}
                  alt="DJ Event"
                  className="w-full h-72 object-cover"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          Live Performances
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {["dQw4w9WgXcQ","dQw4w9WgXcQ"].map((id,i)=>(
            <div key={i} className="aspect-video">
              <iframe
                className="w-full h-full rounded-2xl"
                src={`https://www.youtube.com/embed/${id}`}
                title="DJ Performance"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING CALENDAR */}
      <section className="py-20 px-6 md:px-20 bg-zinc-950 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-8">
          Check Availability
        </h2>
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-center gap-3">
            <Calendar />
            <input
              type="date"
              value={selectedDate}
              onChange={(e)=>setSelectedDate(e.target.value)}
              className="p-3 rounded-xl bg-zinc-900 border border-zinc-700"
            />
          </div>
          {selectedDate && (<p className="text-zinc-400">Selected Date: {selectedDate} — We will confirm availability via email.</p>)}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          Contact & Socials
        </h2>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="flex justify-center gap-8">
            <a href="#" target="_blank" rel="noreferrer"><Instagram size={32} /></a>
            <a href="#" target="_blank" rel="noreferrer"><Youtube size={32} /></a>
            <a href="mailto:booking@djaryan.com"><Mail size={32} /></a>
            <a href="tel:+1234567890"><Phone size={32} /></a>
          </div>
          <form className="grid gap-6 mt-8">
            <input type="text" placeholder="Your Name" className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800" />
            <input type="email" placeholder="Your Email" className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800" />
            <textarea rows="4" placeholder="Event Details" className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800"></textarea>
            <Button className="rounded-2xl py-6 text-lg">Send Inquiry</Button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-zinc-500 bg-zinc-950">
        © {new Date().getFullYear()} DJ Aryan | Indian DJ Austin | All Rights Reserved
      </footer>

    </div>
  );
}
