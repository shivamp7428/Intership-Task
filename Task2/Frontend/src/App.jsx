import { useState, useEffect } from "react";

export default function App() {
  const [popupImage, setPopupImage] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const slides = [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dGVhbXdvcmt8ZW58MHx8MHx8fDA%3D",
    "https://plus.unsplash.com/premium_photo-1720287601920-ee8c503af775?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29kaW5nfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1716703435453-a7733d600d68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1695066964145-245927509533?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW50ZXJucyUyMHdvcmtpbmclMjBvbiUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D",
    "https://media.istockphoto.com/id/1827291486/photo/a-dedicated-mentor-is-explaining-mentees-importance-of-project-while-sitting-at-the-boardroom.webp?a=1&b=1&s=612x612&w=0&k=20&c=3PCse04HxmDXn6LsY1MuQsh01AflW_wR0jwF4tYZ8QY=",
    "https://plus.unsplash.com/premium_photo-1664301795614-104e6d91e09e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QSUyMHByb2dyYW1tZXIlMjBkZWJ1Z2dpbmclMjBvciUyMHByZXNlbnRpbmd8ZW58MHx8MHx8fDA%3D",
  ];

  // Auto slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans bg-gray-50">
      <header className="bg-gradient-to-r from-slate-900 to-blue-800 text-white py-20 text-center shadow-lg">
        <h1 className="text-2xl md:text-4xl font-bold max-w-3xl mx-auto">
          Web Developer Internship Opportunities at Cognifyz Technologies
        </h1>
        <p className="mt-4 text-lg">Where Data Meets Intelligence</p>
        <button
          onClick={() => setShowForm(true)}
          className="mt-6 px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-200 transition"
        >
          Apply Now
        </button>
      </header>
      <section className="p-8 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">
          About the Internship
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Join our <b>Web Developer Internship Program</b> at Cognifyz
          Technologies. This internship runs for <b>1 months</b> and gives you
          the chance to gain hands-on experience in front-end and back-end web
          development, while working on exciting real-world projects.
        </p>
      </section>
      <section className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto p-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-blue-700 mb-3">
            Highlights
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Work on real-world projects</li>
            <li>Mentorship from industry experts</li>
            <li>Boost your coding & problem-solving skills</li>
            <li>Certificate of completion</li>
          </ul>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-blue-700 mb-3">
            Qualifications
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>HTML, CSS, and JavaScript basics </li>
            <li>Knowledge of frameworks (Bootstrap, React, etc.)</li>
            <li>Understanding of APIs & databases</li>
            <li>Passion to learn and grow</li>
          </ul>
        </div>
      </section>
      <section className="p-8 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">
          Our Meeting
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {galleryImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Gallery"
              className="w-36 rounded-lg shadow cursor-pointer hover:scale-110 hover:shadow-lg transition"
              onClick={() => setPopupImage(src)}
            />
          ))}
        </div>
      </section>
      {popupImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setPopupImage(null)}
        >
          <img
            src={popupImage}
            alt="Popup"
            className="max-w-[90%] max-h-[80%] rounded-lg shadow-xl"
          />
        </div>
      )}

      <section className="p-8 max-w-5xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">
          Our WorkFlow
        </h2>
        <div className="w-full max-w-2xl mx-auto overflow-hidden rounded-lg shadow-lg">
          <img
            src={slides[slideIndex]}
            alt="Slideshow"
            className="w-full transition-all duration-700"
          />
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96 relative">
            <h2 className="text-xl font-bold mb-4 text-blue-700">
              Apply for Internship
            </h2>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-2 border rounded"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 border rounded"
              />
              <textarea
                placeholder="Why do you want to join?"
                className="w-full p-2 border rounded"
              ></textarea>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-800 transition"
              >
                Submit
              </button>
            </form>
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
              onClick={() => setShowForm(false)}
            >
              ✖
            </button>
          </div>
        </div>
      )}

    
      <footer className="bg-gray-900 text-gray-300 text-center p-6 mt-10">
        <a href="https://cognifyz.com/">cognifyztech</a> ||  +91xxxxxxx
        <p className="mt-2">© {new Date().getFullYear()} Cognifyz Technologies</p>
      </footer>
    </div>
  );
}
