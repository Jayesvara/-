import { useState } from "react";
import Navbar from "../components/Navbar";

const CreatePage = () => {
  const [filters, setFilters] = useState({
    experience: "",
    gender: "",
    language: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Searching for guides with:\nExperience: ${filters.experience}\nGender: ${filters.gender}\nLanguage: ${filters.language}`
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Find a Guide</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Experience</label>
            <select
              name="experience"
              value={filters.experience}
              onChange={handleChange}
              className="select select-bordered w-full"
            >
              <option value="">Select</option>
              <option value="1-3 years">1-3 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Gender</label>
            <select
              name="gender"
              value={filters.gender}
              onChange={handleChange}
              className="select select-bordered w-full"
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="any">Any</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Language</label>
            <select
              name="language"
              value={filters.language}
              onChange={handleChange}
              className="select select-bordered w-full"
            >
              <option value="">Select</option>
              <option value="english">English</option>
              <option value="japanese">Japanese</option>
              <option value="korean">Korean</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Connect
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;
