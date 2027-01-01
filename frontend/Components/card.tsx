
interface CardProps {
  title: string;
  description: string;
  icon: string;
}

export default function Card({
  title,
  description,
  icon,
}: CardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#101827] p-6 transition duration-300 hover:border-cyan-400/50 hover:-translate-y-1">

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-400/10 text-2xl">
        {icon}
      </div>

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-400">
        {description}
      </p>

    </div>
  );
}
