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

    const updateImages = (moveDirection) => {
        setCurrentIndex(currentIndex + moveDirection);
        setPrevIndex(prevIndex + moveDirection);
        setNextIndex(nextIndex + moveDirection);
        setDirection(0);
    }

    const moveSlide = (moveDirection) => {
        setDirection(moveDirection);
        setTimeout(() => updateImages(moveDirection), 500);
    };

    return (
        <div className='relative overflow-hidden max-w-3xl mx-auto'>
            <div
                className='flex transition-transform duration-500 w-full ease-in-out'
                style={{
                    transform: `translateX(-${(direction+1) * 100}%)`,
                }}
            >
                {[prevIndex, currentIndex, nextIndex].map((imageIndex) => (
                    <img
                        key={imageIndex}
                        src={images[imageIndex%images.length]}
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
