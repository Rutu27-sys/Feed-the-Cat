import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PlayBg from "../assets/game_ui.jpg";
import "./Play.css";

import cat_body1 from "../assets/cat_body1.png";
import cat_tail1 from "../assets/cat_tail1.png";
import cat_ex1 from "../assets/cat_ex1.png";
import cat_ex2 from "../assets/cat_ex2.png";

import Food from "./Food.jsx";
import Food1 from "../assets/food_item1.png";
import Food2 from "../assets/food_item2.png";
import Food3 from "../assets/food_item3.png";

const Play = ({ onBack }) => {
    const gameAreaRef = useRef(null);
    const catRef = useRef(null);
    const mouthRef = useRef(null);
    const [foods, setFoods] = useState([]);
    const [nearFoodIds, setNearFoodIds] = useState([]);
    const [score, setScore] = useState(0);
    const [countdown, setCountdown] = useState(3);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const isMouthOpen = nearFoodIds.length > 0;

    useEffect(() => {
        if (countdown === null || isPaused) return;

        const timer = setTimeout(() => {
            if (countdown > 1) {
                setCountdown((current) => current - 1);
            } else {
                setCountdown(null);
                setIsPlaying(true);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown, isPaused]);

    useEffect(() => {
        const gameArea = gameAreaRef.current;
        if (!gameArea) return;

        const images = [Food1, Food2, Food3];
        const foodWidth = 80;
        const edge = 50;

        const gameWidth = gameArea.clientWidth;
        const minX = edge;
        const maxX = Math.max(
            minX,
            gameWidth - foodWidth - edge
        );

        const zoneWidth = (maxX - minX) / images.length;

        const shuffledImages = [...images].sort(
            () => Math.random() - 0.5
        );

        setFoods(
            shuffledImages.map((image, index) => ({
                id: index + 1,
                image,
                x:
                    minX +
                    index * zoneWidth +
                    Math.random() *
                        Math.max(0, zoneWidth - foodWidth)
            }))
        );
    }, []);

    useEffect(() => {
        const gameArea = gameAreaRef.current;
        const cat = catRef.current;

        if (!gameArea || !cat || !isPlaying || isPaused) {
            return;
        }

        const handleMouseMove = (event) => {
            const gameRect = gameArea.getBoundingClientRect();
            const catWidth = cat.offsetWidth;

            const mouseX = event.clientX - gameRect.left;

            const minX = 50;
            const maxX = Math.max(
                minX,
                gameRect.width - catWidth - 50
            );

            const catX = Math.max(
                minX,
                Math.min(mouseX - catWidth / 2, maxX)
            );

            gsap.to(cat, {
                x: catX,
                duration: 0.15,
                ease: "power2.out",
                overwrite: true
            });
        };

        gameArea.addEventListener("mousemove", handleMouseMove);

        return () => {
            gameArea.removeEventListener(
                "mousemove",
                handleMouseMove
            );

            gsap.killTweensOf(cat);
        };
    }, [isPlaying, isPaused]);

    const getNewFoodX = (currentFoods, currentId) => {
        const gameArea = gameAreaRef.current;
        if (!gameArea) return 50;

        const foodWidth = 80;
        const edge = 50;
        const minGap = 120;

        const minX = edge;
        const maxX = Math.max(
            minX,
            gameArea.clientWidth - foodWidth - edge
        );

        const otherFoods = currentFoods.filter(
            (food) => food.id !== currentId
        );

        let newX = minX;
        let attempts = 0;

        do {
            newX =
                // eslint-disable-next-line react-hooks/purity
                minX + Math.random() * (maxX - minX);

            attempts++;
        } while (
            otherFoods.some(
                (food) => Math.abs(food.x - newX) < minGap
            ) &&
            attempts < 100
        );

        return newX;
    };

    const handleFoodFinish = (item, result) => {
        if (result === "caught") {
            setScore((currentScore) => currentScore + 1);
        }

        setNearFoodIds((current) =>
            current.filter((id) => id !== item.id)
        );

        const newX = getNewFoodX(foods, item.id);
        setFoods((currentFoods) =>
            currentFoods.map((food) =>
                food.id === item.id
                    ? {
                        ...food,
                        x: newX
                    }
                    : food
            )
        );
    };

    const handleMouthProximity = (id, isNear) => {
        setNearFoodIds((current) => {
            if (isNear) {
                return current.includes(id)
                    ? current
                    : [...current, id];
            }

            return current.filter((foodId) => foodId !== id);
        });
    };

    return (
        <div className="Play-ui" ref={gameAreaRef}>
            <img
                src={PlayBg}
                alt="Feed the Cat background"
                className="Play-bg"
                draggable="false"
            />

            <div className="Play-cat" ref={catRef}>
                <img
                    src={cat_body1}
                    className="Play-cat-body"
                    alt="Cat body"
                    draggable="false"
                />

                <img
                    src={cat_tail1}
                    className="Play-cat-tail"
                    alt=""
                    draggable="false"
                />

                <img
                    src={cat_ex1}
                    className={`Play-cat-ex1 ${
                        isMouthOpen ? "expression-hidden" : ""
                    }`}
                    alt="Cat with mouth closed"
                    draggable="false"
                />

                <img
                    src={cat_ex2}
                    className={`Play-cat-ex2 ${
                        isMouthOpen ? "expression-visible" : ""
                    }`}
                    alt="Cat with mouth open"
                    draggable="false"
                />

                <div
                    className="Play-cat-mouth"
                    ref={mouthRef}
                />
            </div>

            <div className="Play-hud">
                <div className="Play-score">
                    Score: {score}
                </div>

                {isPlaying && (
                    <>
                        <button
                            className="Play-pause-btn"
                            onClick={() =>
                                setIsPaused((current) => !current)
                            }
                        >
                            {isPaused ? "Resume ▶" : "Pause ⏸"}
                        </button>

                        <button
                            className="Play-menu-btn"
                            onClick={onBack}
                        >
                            Main Menu
                        </button>
                    </>
                )}
            </div>

            {countdown !== null && (
                <div className="Play-countdown">
                    <div
                        key={countdown}
                        className="Play-countdown-number"
                    >
                        {countdown}
                    </div>
                    <p>Get ready!</p>
                </div>
            )}

            {isPaused && isPlaying && (
                <div className="Play-paused-overlay">
                    <h2>Paused ⏸</h2>
                    <p>Take a little break!</p>
                </div>
            )}

            {foods.map((item) => (
                <Food
                    key={item.id}
                    id={item.id}
                    gameAreaRef={gameAreaRef}
                    mouthRef={mouthRef}
                    image={item.image}
                    xPosition={item.x}
                    isPlaying={isPlaying}
                    isPaused={isPaused}
                    onMouthProximity={(isNear) =>
                        handleMouthProximity(item.id, isNear)
                    }
                    onFinish={(result) =>
                        handleFoodFinish(item, result)
                    }
                />
            ))}
        </div>
    );
};

export default Play;
