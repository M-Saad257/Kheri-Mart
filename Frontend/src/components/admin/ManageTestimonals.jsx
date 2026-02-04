import React, { useEffect, useState } from 'react';
import TestimData from '../../../TestimData'; // Adjust path as needed

const ManageTestimonals = () => {
  const [testimonals, settestimonals] = useState([]);

  useEffect(() => {
    const fetchTestimonals = () => {
      fetch('http://localhost:5000/api/testimonals')
        .then((res) => res.json())
        .then((dbData) => {
          // If DB is empty or data is missing, use local TestimData
          if (!dbData || dbData.length === 0) {
            settestimonals(TestimData);
          } else {
            settestimonals(dbData);
          }
        })
        .catch((err) => {
          console.error('Failed to fetch testimonals, using local data:', err);
          settestimonals(TestimData); // Fallback on error
        });
    };

    fetchTestimonals();
    const interval = setInterval(fetchTestimonals, 5000); // 5s is usually better than 2s for performance

    return () => clearInterval(interval);
  }, []);

  const handleDeleteTestimonals = async (testimonial) => {
    // If it's a database item (has _id), call the API
    if (testimonial._id) {
      try {
        const res = await fetch(`http://localhost:5000/api/testimonals/${testimonial._id}`, {
          method: 'DELETE',
        });

        if (!res.ok) throw new Error('Failed to delete from database');

        // Update state to remove the deleted item
        settestimonals((prev) => prev.filter((t) => t._id !== testimonial._id));
      } catch (err) {
        console.error('❌ Delete failed:', err);
      }
    } else {
      // If it's a local item (no _id), just remove it from UI state
      settestimonals((prev) => prev.filter((t) => t.name !== testimonial.name));
    }
  };

  return (
    <div className="pt-12 px-4 max-w-3xl mx-auto">
      <h2 className="text-2xl text-center font-bold text-[#9f6b4a] mb-6">Manage Testimonials</h2>

      {testimonals.length === 0 ? (
        <p className='text-center text-gray-500'>No testimonials found.</p>
      ) : (
        testimonals.map((t, index) => (
          <div
            key={t._id || index} // Fallback to index if _id doesn't exist (local data)
            className="mb-4 border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex gap-4 items-center justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <p className="text-[#9f6b4a] font-bold">
                {t.name} <span className="text-gray-400 font-normal text-sm">| {t.city}</span>
              </p>
              <p className="text-gray-700 italic mt-1">"{t.message}"</p>
            </div>

            <button
              onClick={() => handleDeleteTestimonals(t)} // Pass 't' (the whole testimonial object)
              className="text-red-600 cursor-pointer text-xl hover:scale-125 transition-transform"
            >
              🗑
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ManageTestimonals;