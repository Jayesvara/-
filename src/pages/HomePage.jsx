import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const HomePage = () => {
  const destinations = [
    { id: "kinkakuji", name: "Kinkaku-ji" },
    { id: "todaiji", name: "Todai-ji" },
    { id: "itsukushima", name: "Itsukushima" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Popular Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="p-4 border rounded-lg shadow hover:shadow-lg bg-base-200"
            >
              <h3 className="font-bold text-lg">{dest.name}</h3>
              <Link
                to={`/note/${dest.id}`}
                className="btn btn-primary mt-4"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
