// import React, { useState, useEffect, useRef } from 'react';

// const ScrollingText = () => {
//   const [text, setText] = useState('Hello World! Hello Again!');
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [direction, setDirection] = useState('down');
//   const containerRef = useRef(null);
//   // useEffect(() => {
//   //   const intervalId = setInterval(() => {
//   //     if (direction === 'down') {
//   //       scrollPosition < text.length - 1 ? setScrollPosition(scrollPosition + 1) : setDirection('up');
//   //     } else {
//   //       scrollPosition > 0 ? setScrollPosition(scrollPosition - 1) : setDirection('down');
//   //     }
//   //   }, 50);
//   //   return () => clearInterval(intervalId);
//   // }, [text, direction]);

//   useEffect(() => {
//   const speed = 2; // Adjust scrolling speed (1-5)
//   let lastScrollPosition = 0;

//   const scrollInterval = setInterval(() => {
//     if (containerRef.current) {
//       const currentScrollPosition = containerRef.current.scrollLeft;
//       const targetScrollPosition = Math.min(currentScrollPosition + speed, containerRef.current.scrollWidth / 2);
//       containerRef.current.scrollTo({ left: targetScrollPosition });

//       // Easing effect
//       lastScrollPosition += speed * (targetScrollPosition - currentScrollPosition) / (containerRef.current.scrollWidth / 2);
//     }
//   }, 10);

//   return () => clearInterval(scrollInterval);
// }, [containerRef]);

//   const handleScroll = (event) => {
//     if (direction === 'down') {
//       event.target.scrollTop < text.length - 1 ? event.target.scrollTop++ : setDirection('up');
//     } else {
//       event.target.scrollTop > 0 ? event.target.scrollTop-- : setDirection('down');
//     }
//   };

//   return (
//     <div className="scroller" onScroll={handleScroll}>
//       {text.split('').map((char, index) => (
//         <span key={index}>{char}</span>
//       ))}
//     </div>
//   );
// };

// export default ScrollingText;