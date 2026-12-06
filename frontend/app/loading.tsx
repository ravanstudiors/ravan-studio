"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Loading() {
    const loaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const loader = loaderRef.current;
        if (!loader) return;

        const bars = loader.querySelectorAll(".bar");
        const logoLockup = loader.querySelector(".page-loader-logo") as HTMLDivElement | null;

        const runAnimations = () => {
            gsap.to(bars, {
                duration: 1.5,
                height: 0,
                stagger: { amount: 0.5 },
                ease: "power4.inOut",
            });

            setTimeout(() => {
                gsap.to(loader, {
                    duration: 0.5,
                    opacity: 0,
                    ease: "power2.inOut",
                    onComplete: () => {
                        loader.style.display = "none";
                    },
                });
            }, 900);
        };

        if (logoLockup) {
            gsap.fromTo(
                logoLockup,
                { opacity: 0 },
                { opacity: 1, duration: 0.45, ease: "power2.out" }
            );
        }

        runAnimations();
    }, []);

    return (
        <>
            <div className="page-loader" ref={loaderRef}>
                <div className="page-loader-logo hide-animation">
                    <Image
                        alt="Ravan Studio Logo"
                        src="/assets/imgs/template/logo/favicon-dark.webp"
                        width={42}
                        height={42}
                        priority
                    />
                    <span>Ravan Studio</span>
                </div>
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
            </div>
        </>
    );
}
