import React from 'react';
import { cn } from '@/lib/utils';

export const AntiqueLoader = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={cn('animate-spin', className)}
    >
      <radialGradient
        id="a12"
        cx=".66"
        fx=".66"
        cy=".3125"
        fy=".3125"
        gradientTransform="scale(1.5)"
      >
        <stop offset="0" stopColor="hsl(var(--primary))"></stop>
        <stop
          offset=".3"
          stopColor="hsl(var(--primary))"
          stopOpacity=".9"
        ></stop>
        <stop
          offset=".6"
          stopColor="hsl(var(--primary))"
          stopOpacity=".6"
        ></stop>
        <stop
          offset=".8"
          stopColor="hsl(var(--primary))"
          stopOpacity=".3"
        ></stop>
        <stop
          offset="1"
          stopColor="hsl(var(--primary))"
          stopOpacity="0"
        ></stop>
      </radialGradient>
      <circle
        transform-origin="center"
        fill="none"
        stroke="url(#a12)"
        strokeWidth="15"
        strokeLinecap="round"
        strokeDasharray="200 1000"
        strokeDashoffset="0"
        cx="100"
        cy="100"
        r="70"
      >
        <animateTransform
          type="rotate"
          attributeName="transform"
          calcMode="spline"
          dur="2"
          values="360;0"
          keyTimes="0;1"
          keySplines="0 0 1 1"
          repeatCount="indefinite"
        ></animateTransform>
      </circle>
      <circle
        transform-origin="center"
        fill="none"
        opacity=".2"
        stroke="hsl(var(--primary))"
        strokeWidth="15"
        strokeLinecap="round"
        cx="100"
        cy="100"
        r="70"
      ></circle>
    </svg>
  );
};
