import React from 'react'
import { assets } from '../assets/assets';
import helthImage from '../assets/care.png';

export const Carewellness = () =>{
  return (

    <div className="p-6 max-w-5xl mx-auto text-gray-800">
      {/* Hero Section with Image */}
       <div>
       <img className='flex w-full my-5' src={helthImage} alt="" />
       </div>
      {/* Hero Section */}
      <section className="bg-blue-100 rounded-2xl p-6 text-center mb-8 shadow-md">
        <h1 className="text-4xl font-bold text-blue-700 mb-2">Care & Wellness</h1>
        <p className="text-lg">Your go-to guide for healthy living and expert-backed self-care tips.</p>
      </section>

      {/* Intro Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Why Care & Wellness Matters</h2>
        <p>
          At Prescripto, we believe that health is more than just treatment — it's about prevention,
          knowledge, and self-care. This section is dedicated to helping you live better, feel stronger,
          and stay informed.
        </p>
      </section>

      {/* Categories */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Explore Wellness Topics</h2>
        <ul className="grid grid-cols-2 gap-4 list-none">
          <li>🧠 Mental Health & Stress</li>
          <li>🍎 Nutrition & Diet</li>
          <li>🏃 Physical Fitness</li>
          <li>👨‍👩‍👧 Family & Children’s Health</li>
          <li>🛏 Sleep & Recovery</li>
          <li>💊 Preventive Care</li>
        </ul>
      </section>

      {/* Featured Articles */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Featured Articles</h2>
        <ul className="list-disc pl-6">
          <li><strong>10 Daily Habits to Boost Your Health</strong> – Start small, live big!</li>
          <li><strong>Foods That Help Fight Fatigue</strong> – Eat for energy every day.</li>
          <li><strong>When Should You See a Therapist?</strong> – Spot the signs early.</li>
          <li><strong>How to Stay Fit Without a Gym</strong> – Simple home exercises.</li>
        </ul>
      </section>

      {/* Doctor's Advice */}
      <section className="bg-gray-100 rounded-xl p-4 mb-8 shadow-sm">
        <h2 className="text-2xl font-semibold mb-2">Doctor’s Advice Corner</h2>
        <p className="italic">
          “Prevention is better than cure. Eat well, sleep enough, manage stress — and get regular
          checkups.”<br />– Dr. Asha Mehta, General Physician
        </p>
      </section>

      {/* Self-Care Checklist */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Your Quick Self-Care Checklist</h2>
        <ul className="list-disc pl-6">
          <li>✔ Drink 8 glasses of water daily</li>
          <li>✔ Sleep at least 7 hours a night</li>
          <li>✔ Walk 30 minutes every day</li>
          <li>✔ Eat fruits and veggies</li>
          <li>✔ Take breaks from screen time</li>
        </ul>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-blue-50 p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold mb-2">Need Expert Help?</h2>
        <p>
          Talk to our certified doctors now — <a href="/doctors"className="text-blue-600 underline">Book an appointment</a> in just a few clicks.
        </p>
      </section>
    </div>
  );
}