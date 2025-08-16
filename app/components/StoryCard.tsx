"use client";

import React, { useState, useRef, useEffect } from 'react'; 
import Link from 'next/link';
import type { Story } from '@/lib/types';
import Voiceprint from './Voiceprint'; 

const CupertinoIcon = ({ className }: { className?: string }) => (
  // ... (SVG code remains the same)
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <text
      x="50%"
      y="52%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontSize="12"
      fontWeight="600"
      fill="currentColor"
      stroke="none"
    >
      C
    </text>
  </svg>
);

const StoryCard = ({ id, title, speaker, tags, summary, promptCategoryLabel, ...story }: Story) => {
    const storyYear = story.specificYear || story.startYear;
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);
    const tooltipRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
            if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
                setIsTooltipVisible(false);
            }
        };
        // Add listener when the tooltip is visible
        if (isTooltipVisible) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        // Cleanup the listener
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isTooltipVisible]);

    return (
        <Link 
          href={`/story/${id}`} 
          className="group/card relative flex flex-col bg-white rounded-xl border border-stone-200 p-6 text-center transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:z-20 hover:scale-[1.02]"
        >
            {promptCategoryLabel && (
                // ✨ 4. Add ref and onClick to the tooltip's parent div
                <div 
                  ref={tooltipRef}
                  onClick={(e) => {
                    e.preventDefault(); // Prevents the Link from navigating on icon click
                    e.stopPropagation(); // Stops the event from bubbling up
                    setIsTooltipVisible(!isTooltipVisible);
                  }}
                  className="group absolute top-2 right-2 p-1 z-10 cursor-pointer" 
                >
                    <CupertinoIcon className="w-6 h-6 text-stone-300 group-hover/card:text-stone-500 transition-colors" />

                    {/* ✨ 5. Update className to be dynamic */}
                    <span className={`
                      absolute bottom-full right-0 mb-2
                      md:top-full md:left-0 md:mt-2 md:bottom-auto md:right-auto
                      w-max max-w-xs md:max-w-sm lg:max-w-md
                      bg-stone-800 text-white text-[14px] font-semibold 
                      px-3 py-1.5 rounded-md 
                      transition-opacity duration-200 pointer-events-none
                      shadow-lg
                      ${isTooltipVisible ? 'opacity-100' : 'opacity-0'} group-hover:opacity-100
                    `}>
                        {`Cupertino Stories: ${promptCategoryLabel}`}
                    </span>
                </div>
            )}

            {/* --- Main Content --- */}
            <div className="flex flex-col flex-grow items-center">
                <p className="text-sm font-semibold text-amber-700">{speaker}</p>
                <h3 className="text-3xl font-serif text-stone-900 mt-2 transition-colors duration-300 group-hover/card:text-amber-800">{title}</h3>
                {storyYear && (
                    <p className="text-xs text-stone-500 font-mono mt-2">EST. {storyYear}</p>
                )}
                <p className="text-stone-600 mt-4 max-w-prose flex-grow">{summary}</p>
                
                {tags && tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        {tags?.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs font-medium text-stone-600 bg-stone-100 px-2 py-1 rounded-full">{tag}</span>
                        ))}
                    </div>
                )}
            </div>

            {/* --- Voiceprint Graphic --- */}
            <div className="mt-6 pt-6 border-t border-stone-100 flex-shrink-0">
                <div className="w-48 h-10 mx-auto">
                    <Voiceprint text={id} />
                </div>
            </div>
        </Link>
    );
};

export default StoryCard;