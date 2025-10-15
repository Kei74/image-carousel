"use client"; // This is a client component

import React, { useEffect, useState } from 'react';
// import styles from '../styles/Carousel.module.css'; // Create CSS module for styles

const Carousel = ({ autoScroll }) => {
    const images = [
        '/images/image1.png',
        '/images/image2.png',
        '/images/image3.png',
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(images.length - 1);
    const [nextIndex, setNextIndex] = useState(1);
    const [direction, setDirection] = useState(0);
    const [isSliding, setIsSliding] = useState(false);

    const updateImages = () => {
        setIsSliding(false);
        const newIndex = currentIndex + direction + images.length;
        setCurrentIndex( newIndex % images.length);
        setPrevIndex((newIndex - 1) % images.length);
        setNextIndex((newIndex + 1) % images.length);
        setDirection(0);
        console.log(`New: ${prevIndex}, ${currentIndex}, ${nextIndex}`);
    }

    const moveSlide = (moveDirection) => {
        console.log(`Moving ${moveDirection}`);

        setDirection(moveDirection);
        setIsSliding(true);
        //setTimeout(() => updateImages(moveDirection), 500);
    };

    return (
        <div className='relative overflow-hidden max-w-3xl mx-auto'>
            <div
                className={`flex transition-transform ${isSliding ? "duration-500" : "duration-0"} w-full ease-in-out`}
                style={{
                    transform: `translateX(-${isSliding ? ((direction + 1) * 100) : 100}%)`,
                }}
                onTransitionEnd={() => isSliding ? updateImages() : null}
            >
                {[prevIndex, currentIndex, nextIndex].map((imageIndex, index) => (
                    <img
                        key={index}
                        src={images[imageIndex]}
                        alt={`Slide ${currentIndex + 1}`}
                        className='w-full object-cover'
                    />
                ))}
            </div>
            <div>
                <button onClick={() => moveSlide(-1)}>Previous</button>
                <button onClick={() => moveSlide(1)}>Next</button>
            </div>
        </div>
    );
};

export default Carousel;
