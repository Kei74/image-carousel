"use client";

import React, { useEffect, useState } from 'react';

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
        // Increment/Decrement the images in each position
        const newIndex = currentIndex + direction + images.length;
        setCurrentIndex(newIndex % images.length);
        setPrevIndex((newIndex - 1) % images.length);
        setNextIndex((newIndex + 1) % images.length);

        // Stop slide and reset position to middle image, the one just scrolled to.
        setIsSliding(false);
        setDirection(0);
    }

    const moveSlide = (moveDirection) => {
        // Start the slide by setting move direction
        if (isSliding == false) {
            setDirection(moveDirection);
            setIsSliding(true);
        }
    };

    const scrollInterval = 3000;

    // useEffect for autoscroll
    useEffect(() => {
        let intervalId;

        if (autoScroll) {
            intervalId = setInterval(() => {moveSlide(1);}, scrollInterval);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [autoScroll, currentIndex]); // Reset interval after each scroll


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
