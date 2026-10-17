
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Food.css";

const Food = ({
    gameAreaRef,
    mouthRef,
    image,
    xPosition,
    onFinish,
    onMouthProximity,
    isPlaying,
    isPaused
}) => {
    const foodRef = useRef(null);
    const tweenRef = useRef(null);

const callbacksRef = useRef({ onFinish, onMouthProximity });

useEffect(() => {
    callbacksRef.current = { onFinish, onMouthProximity };
}, [onFinish, onMouthProximity]);

    useEffect(() => {
        const food = foodRef.current;
        const gameArea = gameAreaRef.current;
        const mouth = mouthRef.current;

        if (!food || !gameArea || !mouth || !isPlaying) {
            return;
        }

        let finished = false;
        let wasNearMouth = false;

        const gameHeight = gameArea.clientHeight;
        const foodHeight = food.offsetHeight;
        const bottomY = gameHeight - foodHeight;

        gsap.set(food, {
            x: xPosition,
            y: 0,
            autoAlpha: 1
        });

        const finishFood = (result) => {
            if (finished) return;

            finished = true;

           callbacksRef.current.onMouthProximity?.(false);

            tweenRef.current?.kill();
            tweenRef.current = null;

            gsap.set(food, { autoAlpha: 0 });

            callbacksRef.current.onFinish?.(result);
        };

        const tween = gsap.to(food, {
            y: bottomY,
            duration: 5,
            ease: "none",

            onComplete: () => {
                finishFood("missed");
            },

            onUpdate: () => {
                if (finished) return;

                const foodRect = food.getBoundingClientRect();
                const mouthRect = mouth.getBoundingClientRect();

                const isNear =
                    foodRect.right > mouthRect.left &&
                    foodRect.left < mouthRect.right &&
                    foodRect.bottom >= mouthRect.top - 90 &&
                    foodRect.top <= mouthRect.bottom;

                if (isNear !== wasNearMouth) {
                    wasNearMouth = isNear;
                    callbacksRef.current.onMouthProximity?.(isNear);
                }

                const isColliding =
                    foodRect.right > mouthRect.left &&
                    foodRect.left < mouthRect.right &&
                    foodRect.bottom > mouthRect.top &&
                    foodRect.top < mouthRect.bottom;

                if (isColliding) {
                    finishFood("caught");
                }
            }
        });

        tweenRef.current = tween;

        if (isPaused) {
            tween.pause();
        }

        return () => {
            tween.kill();

            if (tweenRef.current === tween) {
                tweenRef.current = null;
            }
        };
    }, [
        gameAreaRef,
        mouthRef,
        xPosition,
        isPlaying,
        isPaused
    ]);

    useEffect(() => {
        const tween = tweenRef.current;
        if (!tween) return;

        if (isPaused) {
            tween.pause();
        } else {
            tween.resume();
        }
    }, [isPaused, xPosition, isPlaying]);

    return (
        <div className="Food_1" ref={foodRef}>
            <img
                src={image}
                className="Food_1-img"
                alt="Falling food"
                draggable="false"
            />
        </div>
    );
};

export default Food;
