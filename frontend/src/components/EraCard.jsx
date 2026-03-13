import { Link } from "react-router-dom";

const EraCard = ({ era }) => {
  return (
    <Link
      to={`/era/${era.slug}`}
      className="relative group rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
    >
      <img
        src={era.image}
        alt={era.name}
        className="w-full h-80 object-cover brightness-75 group-hover:brightness-90 transition"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-3xl font-bold tracking-wide text-white drop-shadow-lg">
          {era.name}
        </h2>
      </div>
    </Link>
  );
};

export default EraCard;