import React, { useEffect, useRef } from 'react';

const AutoScrollText = ({ text }) => {
  const containerRef = useRef(null); // Reference to the scrolling container

  // Duplicate the text to create the seamless loop effect
  const loopedText = `${text} ${text}`;

  useEffect(() => {
    // Basic auto-scrolling animation (can be enhanced with more sophisticated logic)
    const scrollInterval = setInterval(() => {
      if (containerRef.current) {
        containerRef.current.scrollLeft += 1; // Adjust scrolling speed
        if (containerRef.current.scrollLeft >= containerRef.current.scrollWidth / 2) {
          containerRef.current.scrollLeft = 0; // Reset position for loop
        }
      }
    }, 40); // Adjust interval for desired speed

    return () => clearInterval(scrollInterval); // Clean up the interval on component unmount
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        overflowX: 'hidden',
        overflowY:'auto', // Hide the scrollbar
        whiteSpace: 'nowrap', // Prevent text from wrapping
        width: '85%',
        height: '50%',
        backgroundColor: 'lightbrown', // Set the background color here
        border: '1px solid black',
        fontSize:'24px',
        paddingRight:'20px',
        

       
      }}
    >
      {loopedText}
    </div>
  );
};

export default AutoScrollText;
