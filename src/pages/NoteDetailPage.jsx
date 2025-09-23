import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const NoteDetailPage = () => {
  const { id } = useParams();

  const details = {
    kinkakuji: {
      name: "Kinkaku-ji",
      history:
        "Kinkaku-ji, also known as the Golden Pavilion, is a Zen Buddhist temple in Kyoto. Built in 1397, it is famous for its golden exterior and beautiful gardens.",
      fare: "2000 yen",
    },
    todaiji: {
      name: "Todai-ji",
      history:
        "Todai-ji is a Buddhist temple complex in Nara, Japan. Constructed in 752, it houses the world's largest bronze statue of the Buddha Vairocana.",
      fare: "1500 yen",
    },
    itsukushima: {
      name: "Itsukushima",
      history:
        "Itsukushima Shrine, located on Miyajima Island, is renowned for its 'floating' torii gate. The shrine was first built in the 12th century.",
      fare: "1800 yen",
    },
  };

  const destination = details[id];

  if (!destination) {
    return (
      <div>
        <Navbar />
        <div className="p-6 text-center">Destination not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-3xl font-bold">{destination.name}</h2>
        <p className="mt-4">{destination.history}</p>
        <p className="mt-2 font-semibold">Fare: {destination.fare}</p>
        <Link to="/create" className="btn btn-secondary mt-6">
          Connect with a Guide
        </Link>
      </div>
    </div>
  );
};

export default NoteDetailPage;
