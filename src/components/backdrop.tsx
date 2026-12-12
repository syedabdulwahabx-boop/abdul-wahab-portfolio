/** Plain white page backdrop with a few very faint, slowly floating 3D shapes. Sizes are set by font-size so the shading scales. */
const shapes = [
  { kind: "orb-3d", size: "text-[7rem] sm:text-[11rem]", pos: "-left-10 top-[16%] sm:left-[4%]", delay: "0s" },
  { kind: "orb-3d", size: "text-[3rem] sm:text-[4.5rem]", pos: "right-[8%] top-[24%]", delay: "-2s" },
  { kind: "ring-3d", size: "text-[6rem] sm:text-[9rem]", pos: "-right-8 top-[56%] sm:right-[5%]", delay: "-4s" },
  { kind: "orb-3d", size: "text-[2.25rem] sm:text-[3rem]", pos: "left-[12%] top-[70%]", delay: "-1s" },
  { kind: "orb-3d", size: "text-[4.5rem] sm:text-[7rem]", pos: "right-[18%] -bottom-8", delay: "-3s" },
  { kind: "ring-3d", size: "text-[3rem] sm:text-[4rem]", pos: "left-[30%] top-[10%] hidden sm:block", delay: "-5s" },
];

export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-70"
    >
      {shapes.map((shape, i) => (
        <span
          key={i}
          style={{ animationDelay: shape.delay }}
          className={`animate-float absolute block size-[1em] ${shape.kind} ${shape.size} ${shape.pos}`}
        />
      ))}
    </div>
  );
}
