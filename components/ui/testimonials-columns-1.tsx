"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";

export type Testimonial = {
  text: string;
  /** Optionales Foto. Ohne Foto werden die Initialen gezeigt. */
  image?: string;
  initials?: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  const reduce = useReducedMotion();

  return (
    <div className={props.className}>
      <motion.div
        animate={reduce ? undefined : { translateY: "-50%" }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 bg-background pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(
                ({ text, image, initials, name, role }, i) => (
                  <figure
                    className="w-full max-w-xs rounded-3xl border border-border bg-white p-8 shadow-lg shadow-primary/10"
                    key={i}
                  >
                    <blockquote className="text-[15px] leading-relaxed text-ink/80">
                      {text}
                    </blockquote>
                    <figcaption className="mt-5 flex items-center gap-3">
                      {image ? (
                        <img
                          width={40}
                          height={40}
                          src={image}
                          alt=""
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-mist text-[13px] font-semibold text-hayy-blue-deep"
                        >
                          {initials}
                        </span>
                      )}
                      <span className="flex flex-col">
                        <span className="text-[15px] leading-5 font-medium tracking-tight text-ink">
                          {name}
                        </span>
                        <span className="text-[14px] leading-5 tracking-tight text-muted">
                          {role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                ),
              )}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
