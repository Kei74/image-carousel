"use client";

import React, { useEffect, useState } from 'react';

const Carousel = ({ autoScroll, images }) => {

    const autoScrollInterval = 3000;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(images.length - 1);
    const [nextIndex, setNextIndex] = useState(1);

    const [direction, setDirection] = useState(0);

    const [isSliding, setIsSliding] = useState(false);

    const [slideBuffer, setSlideBuffer] = useState(null);


    const swapImages = () => {
        // Swap the images for prev, curr and next slot with the next set of images, as per direction
        const newIndex = currentIndex + direction + images.length;
        setCurrentIndex(newIndex % images.length);
        setPrevIndex((newIndex - 1) % images.length);
        setNextIndex((newIndex + 1) % images.length);
    };

    const stopSlide = () => {
        if (!isSliding)
            return;

        swapImages();

        // Stop slide and reset position to middle image, the one just scrolled to.
        setIsSliding(false);
        const currentDirection = direction;
        setDirection(0);

        // If there's a buffered direction, start that next
        if (slideBuffer !== null) {
            const bufferedSlideDirection = slideBuffer;
            setSlideBuffer(null); // Clear the buffer
            startSlide(bufferedSlideDirection);
        }
    };

    const startSlide = (moveDirection) => {
        // Start the slide by setting move direction
        if (isSliding == false) {
            setDirection(moveDirection);
            setIsSliding(true);
            return;
        }

        // If scroll direction opposite to current scroll, stop scrolling
        if (moveDirection + direction == 0) {
            setDirection(0);
            return;
        }

        // If scroll direction is same as current scroll
        setSlideBuffer(moveDirection);
    };

    // useEffect for autoscroll
    useEffect(() => {
        let intervalId;

        if (autoScroll) {
            intervalId = setInterval(() => { startSlide(1); }, autoScrollInterval);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [autoScroll, direction]); // Reset interval after each scroll


    return (
        <div className='relative overflow-hidden max-w-3xl mx-auto'>
            <div
                className={`flex transition-transform ${isSliding ? "duration-500" : "duration-0"} w-full ease-in-out`}
                style={{
                    transform: `translateX(-${isSliding ? ((direction + 1) * 100) : 100}%)`,
                }}
                onTransitionEnd={() => isSliding ? stopSlide() : null}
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
            <div className='mt-2'>
                <button
                    onClick={() => startSlide(-1)}
                    className="mr-2 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg
                        transition duration-200 ease-in-out transform hover:bg-blue-600"
                >
                    Previous
                </button>
                <button
                    onClick={() => startSlide(1)}
                    className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg
                        transition duration-200 ease-in-out transform hover:bg-blue-600"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Carousel;
