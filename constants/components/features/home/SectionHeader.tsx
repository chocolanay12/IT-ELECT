type SectionHeadingProps = {
  title: string;
  description: string;
  align?: "left" | "center" | "right";
  children?: React.ReactNode; // optional slot for buttons
};

export function SectionHeading({
  title,
  description,
  align = "left",
  children,
}: SectionHeadingProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-6`}
    >
      {/* LEFT */}
      <div className={`space-y-3 ${alignmentClasses[align]}`}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight relative">
          {/* Accent underline */}
          <span className="relative z-10">{title}</span>
          <span className="absolute left-0 bottom-0 w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full sm:hidden md:block"></span>
        </h2>

        <p className="max-w-[700px] text-gray-400 text-lg sm:text-base md:text-lg">
          {description}
        </p>
      </div>

      {/* RIGHT (CUSTOM BUTTON / CHILDREN) */}
      {children && (
        <div className="mt-4 sm:mt-0 shrink-0 flex justify-center sm:justify-end">
          {children}
        </div>
      )}
    </div>
  );
}