import Image from "next/image";
import Link from "next/link";

interface PortfolioBoxProps {
  data: {
    id: number;
    title: string;
    image: string;
    urlGithub: string;
    urlDemo: string;
  };
}

const PortfolioBox = (props: PortfolioBoxProps) => {
  const { data } = props;
  const { id, title, image, urlDemo, urlGithub } = data;

  return (
    <div
      key={id}
      className="p-5 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20 
                 transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
    >
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>

      <div className="overflow-hidden rounded-xl">
        <Image
          src={image}
          alt={title}
          width={400}
          height={250}
          className="w-full h-auto object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      <div className="flex gap-3 mt-6">
        <Link
          href={urlGithub}
          target="_blank"
          className="px-3 py-1.5 text-sm rounded-lg bg-gray-800 text-white 
                     hover:bg-gray-700 transition-colors duration-200 shadow-sm"
        >
          Github
        </Link>

        <Link
          href={urlDemo}
          target="_blank"
          className="px-3 py-1.5 text-sm rounded-lg 
                     bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white 
                     hover:opacity-90 transition-opacity duration-200 shadow-sm"
        >
          Live demo
        </Link>
      </div>
    </div>
  );
};

export default PortfolioBox;
