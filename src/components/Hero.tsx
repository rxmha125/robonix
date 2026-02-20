import React from 'react';
import Spline from '@splinetool/react-spline/next';

export default function Hero() {
    return (
        <section className="hero-container">
            <div className="spline-background">
                <Spline scene="https://prod.spline.design/gCl9Q4BEppaXQ0H5/scene.splinecode" />
            </div>

            <div className="hero-content animate-fade-in content-bottom">
                <div className="llm-input-wrapper glass-panel">
                    <input
                        type="text"
                        className="llm-input"
                        placeholder="What do you want to build today?"
                    />
                    <button className="llm-submit">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
