"use client";

import React, { useEffect } from "react";
import "aos/dist/aos.css";
import Aos from "aos";
import { OurChallenges } from "../export";
import OurChallengecard from "../cards/cards/OurChallengeCard";
import Link from "next/link";


const OurchallangeSection = () => {
    useEffect(() => {
        Aos.init({
            offset: 120,
            duration: 900,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    return (
        <section
            id="core-values"
            className="w-full bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28 h-max "
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div>
                    <h1
                        data-aos="fade-up"
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-16 sm:mb-20"
                    >
                        Our Challenges (Sub-Contract)
                    </h1>
                </div>
                <div
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="grid gap-10 xl:grid-cols-2 sm:gap-14 sm:grid-cols-2 lg:grid-cols-3  
                    "
                >
                    {OurChallenges.map((item, index) => (
                        <Link href={`/our-challenges/${index}`} key={index}>
                        <div
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={200 + index * 120}
                            className="h-full"
                        >
                            <OurChallengecard 
                            imageurl={item.image}
                            title={item.title}
                            description={item.about}
                            />
                        </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurchallangeSection;
