"use client";

import { useState, useEffect } from "react";

const roles = [
  "Product Manager",
  "Explorer",
  "Technical Lead",
  "Builder",
  "Business Analyst",
  "Problem Solver",
  "Data Analyst",
  "Lifelong Learner",
  "Transformation Specialist",
  "Entrepreneur",
  "Product Owner",
  "Bringing Ideas To Life",
  "AI Enthusiast",
  "Systems Thinker",
  "World Traveller",
];

const TYPE_SPEED = 80;
const DELETE_SPEED = 50;
const PAUSE_AFTER_TYPE = 2000;
const PAUSE_AFTER_DELETE = 400;

export default function RoleCycler() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting" | "waiting">("typing");

  useEffect(() => {
    const fullText = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    switch (phase) {
      case "typing":
        if (text.length < fullText.length) {
          timeout = setTimeout(() => {
            setText(fullText.slice(0, text.length + 1));
          }, TYPE_SPEED);
        } else {
          timeout = setTimeout(() => {
            setPhase("pausing");
          }, PAUSE_AFTER_TYPE);
        }
        break;

      case "pausing":
        setPhase("deleting");
        break;

      case "deleting":
        if (text.length > 0) {
          timeout = setTimeout(() => {
            setText(text.slice(0, -1));
          }, DELETE_SPEED);
        } else {
          timeout = setTimeout(() => {
            setPhase("waiting");
          }, PAUSE_AFTER_DELETE);
        }
        break;

      case "waiting":
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setPhase("typing");
        break;
    }

    return () => clearTimeout(timeout);
  }, [text, phase, roleIndex]);

  return (
    <div className="font-mono text-[clamp(0.85rem,2.5vh,1.75rem)]">
      <div className="text-navy-900/60">
        I&apos;m Stephen &mdash;
      </div>
      <div>
        <span className="text-navy-900 font-semibold">{text}</span>
        <span className="animate-blink text-navy-900/70">|</span>
      </div>
    </div>
  );
}
