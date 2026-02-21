export default function SkillTab({ icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        inline-flex
        items-center
        gap-2
        px-3
        py-1.5
        rounded-lg
        border border-dashed border-black
        bg-blue-100
        text-sm
        font-bold
        text-black
        font-satoshi

        transition-all
        duration-200
        hover:scale-105
        hover:bg-blue-200
        hover:shadow-md
      "
    >
      <span className="w-4 h-4">{icon}</span>
      {label}
    </a>
  );
}