// import { useEffect, useState } from "react";
// import { apiGet, apiPost } from "../utils/api";

// const categories = {
//   "Programming": ["Java", "Python", "C", "C++", "JavaScript", "PHP"],
//   "Web Development": ["HTML", "CSS", "React", "Angular", "Node.js", "Express.js"],
//   "Database": ["MongoDB", "MySQL", "SQL"],
//   "Cloud": ["AWS", "Azure", "Google Cloud"],
//   "Other": ["Git", "Data Structures", "Problem Solving"]
// };

// const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

// const Explore = () => {
//   const [skills, setSkills] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedSkill, setSelectedSkill] = useState(null);

//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [level, setLevel] = useState("All");

//   const fetchSkills = async () => {
//     try {
//       const data = await apiGet("/api/skills");
//       setSkills(data || []);
//     } catch (err) {
//       console.error("Explore fetch error:", err.message);
//       setSkills([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRequest = async (skillId) => {
//     const message = prompt("Enter a short message for the teacher:");
//     if (!message || !message.trim()) return;

//     try {
//       const data = await apiPost("/api/requests", {
//         skillId,
//         message: message.trim()
//       });

//       alert(data?.message || "Request sent successfully!");
//     } catch (err) {
//       console.error("Request error:", err.message);
//       alert("Failed to send request");
//     }
//   };

//   const filteredSkills = skills.filter((skill) => {
//     const query = search.toLowerCase().trim();

//     const matchesSearch =
//       skill.skillName?.toLowerCase().includes(query) ||
//       skill.description?.toLowerCase().includes(query) ||
//       skill.user?.name?.toLowerCase().includes(query);

//     const skillCategory = Object.keys(categories).find((cat) =>
//       categories[cat].some(
//         (name) => name.toLowerCase() === skill.skillName?.toLowerCase()
//       )
//     ) || "Other";

//     const matchesCategory =
//       category === "All" || skillCategory === category;

//     const matchesLevel =
//       level === "All" ||
//       skill.level?.toLowerCase() === level.toLowerCase();

//     return matchesSearch && matchesCategory && matchesLevel;
//   });

//   const clearFilters = () => {
//     setSearch("");
//     setCategory("All");
//     setLevel("All");
//   };

//   useEffect(() => {
//     fetchSkills();
//   }, []);

//   if (loading) {
//     return <p className="text-center mt-4">Loading skills...</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <h2 className="text-primary mb-4">Explore Skills</h2>

//       {/* Search and Filters */}
//       <div className="card shadow-sm border-0 mb-4">
//         <div className="card-body">
//           <div className="row g-3">

//             <div className="col-md-6">
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="🔍 Search skills, descriptions or teachers..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//               />
//             </div>

//             <div className="col-md-3">
//               <select
//                 className="form-select"
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//               >
//                 <option value="All">All Categories</option>
//                 {Object.keys(categories).map((cat) => (
//                   <option key={cat} value={cat}>{cat}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="col-md-3">
//               <select
//                 className="form-select"
//                 value={level}
//                 onChange={(e) => setLevel(e.target.value)}
//               >
//                 <option value="All">All Levels</option>
//                 {levels.map((l) => (
//                   <option key={l} value={l}>{l}</option>
//                 ))}
//               </select>
//             </div>

//           </div>

//           <div className="d-flex justify-content-between align-items-center mt-3">
//             <small className="text-muted">
//               Showing {filteredSkills.length} of {skills.length} skills
//             </small>

//             <button
//               className="btn btn-sm btn-outline-secondary"
//               onClick={clearFilters}
//             >
//               Clear Filters
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Skill Cards */}
//       {filteredSkills.length === 0 ? (
//         <div className="text-center mt-5">
//           <h5>No skills found 🙁</h5>
//           <p className="text-muted">
//             Try changing your search or filters.
//           </p>
//           <button className="btn btn-outline-primary" onClick={clearFilters}>
//             Reset Filters
//           </button>
//         </div>
//       ) : (
//         <div className="row">
//           {filteredSkills.map((skill) => (
//             <div className="col-md-4 mb-3" key={skill._id}>
//               <div
//                 className="card shadow-sm h-100 border rounded-3"
//                 style={{
//                   minHeight: "260px",
//                   transition: "all 0.3s ease",
//                   cursor: "pointer"
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.classList.add(
//                     "shadow-lg",
//                     "border-primary"
//                   );
//                   e.currentTarget.style.transform = "translateY(-7px)";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.classList.remove(
//                     "shadow-lg",
//                     "border-primary"
//                   );
//                   e.currentTarget.style.transform = "translateY(0)";
//                 }}
//               >
//                 <div className="card-body d-flex flex-column">

//                   <h5 className="card-title">{skill.skillName}</h5>

//                   <p
//                     className="text-muted mb-2"
//                     style={{
//                       height: "60px",
//                       overflow: "hidden",
//                       display: "-webkit-box",
//                       WebkitLineClamp: 3,
//                       WebkitBoxOrient: "vertical"
//                     }}
//                   >
//                     {skill.description || "No description provided"}
//                   </p>

//                   <p className="mb-2">
//                     <small>
//                       Level: {skill.level || "Not specified"}
//                     </small>
//                   </p>

//                   <p className="mb-3">
//                     👤 <small>
//                       {skill.user?.name} ({skill.user?.email})
//                     </small>
//                   </p>

//                   <div className="mt-auto d-flex gap-2">
//                     <button
//                       className="btn btn-outline-primary btn-sm"
//                       onClick={() => setSelectedSkill(skill)}
//                     >
//                       See More
//                     </button>

//                     <button
//                       className="btn btn-outline-success btn-sm"
//                       onClick={() => handleRequest(skill._id)}
//                     >
//                       Request to Learn
//                     </button>
//                   </div>

//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Skill Details Modal */}
//       {selectedSkill && (
//         <div
//           className="modal show d-block"
//           tabIndex="-1"
//           role="dialog"
//           style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//           onClick={() => setSelectedSkill(null)}
//         >
//           <div
//             className="modal-dialog modal-dialog-centered"
//             role="document"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="modal-content">

//               <div className="modal-header">
//                 <h5 className="modal-title">
//                   {selectedSkill.skillName}
//                 </h5>

//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setSelectedSkill(null)}
//                 ></button>
//               </div>

//               <div className="modal-body">
//                 <h6>Description</h6>
//                 <p style={{
//                   whiteSpace: "pre-wrap",
//                   overflowWrap: "anywhere"
//                 }}>
//                   {selectedSkill.description || "No description provided"}
//                 </p>

//                 <hr />

//                 <h6>Skill Level</h6>
//                 <p>{selectedSkill.level || "Not specified"}</p>

//                 <hr />

//                 <h6>Skill Teacher</h6>
//                 <p className="mb-1">
//                   <strong>Name:</strong>{" "}
//                   {selectedSkill.user?.name || "Unknown"}
//                 </p>

//                 <p className="mb-1">
//                   <strong>Email:</strong>{" "}
//                   {selectedSkill.user?.email || "Not available"}
//                 </p>
//               </div>

//               <div className="modal-footer">
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setSelectedSkill(null)}
//                 >
//                   Close
//                 </button>

//                 <button
//                   className="btn btn-success"
//                   onClick={() => handleRequest(selectedSkill._id)}
//                 >
//                   Request to Learn
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Explore;




import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../utils/api";

const categories = {
  Programming: ["Java", "Python", "C", "C++", "JavaScript", "PHP"],
  "Web Development": ["HTML", "CSS", "React", "Angular", "Node.js", "Express.js"],
  Database: ["MongoDB", "MySQL", "SQL"],
  Cloud: ["AWS", "Azure", "Google Cloud"],
  Other: ["Git", "Data Structures", "Problem Solving"]
};

const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

const Explore = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const fetchSkills = async () => {
    try {
      const data = await apiGet("/api/skills");
      setSkills(data || []);
    } catch (err) {
      console.error("Explore fetch error:", err.message);
      setSkills([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (skillId) => {
    const message = prompt("Enter a short message for the teacher:");
    if (!message || !message.trim()) return;

    try {
      const data = await apiPost("/api/requests", {
        skillId,
        message: message.trim()
      });

      alert(data?.message || "Request sent successfully!");
    } catch (err) {
      console.error("Request error:", err.message);
      alert("Failed to send request");
    }
  };

  const filteredSkills = skills.filter((skill) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      skill.skillName?.toLowerCase().includes(query) ||
      skill.description?.toLowerCase().includes(query) ||
      skill.user?.name?.toLowerCase().includes(query);

    const skillCategory =
      Object.keys(categories).find((cat) =>
        categories[cat].some(
          (name) => name.toLowerCase() === skill.skillName?.toLowerCase()
        )
      ) || "Other";

    const matchesCategory =
      category === "All" || skillCategory === category;

    const matchesLevel =
      level === "All" ||
      skill.level?.toLowerCase() === level.toLowerCase();

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setLevel("All");
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading skills...</p>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .explore-background {
  min-height: 100vh;
  background: transparent;
}

        .skill-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .skill-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.25) !important;
        }

        @media (max-width: 768px) {
          .explore-background {
            background-attachment: scroll;
          }
        }
      `}</style>

      <div className="explore-background py-4">
        <div className="container">

          {/* Heading */}
          <h2
  className="fw-bold mb-4 text-white"
  style={{
    fontSize: "32px",
    textShadow: "2px 3px 8px rgba(0,0,0,0.9)",
    letterSpacing: "0.5px"
  }}
>
  Explore Skills
</h2>

          {/* Search and Filters */}
          <div className="card shadow border-0 rounded-3 mb-4">
            <div className="card-body p-3 p-md-4">

              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="🔍 Search skills, descriptions or teachers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="All">All Categories</option>
                    {Object.keys(categories).map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    <option value="All">All Levels</option>
                    {levels.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">

                <small className="text-muted">
                  Showing {filteredSkills.length} of {skills.length} skills
                </small>

                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>

              </div>
            </div>
          </div>

          {/* Skill Cards */}
          {filteredSkills.length === 0 ? (
            <div className="card border-0 shadow rounded-3 text-center p-4">
              <h5>No skills found 🙁</h5>
              <p className="text-muted">
                Try changing your search or filters.
              </p>
              <button
                className="btn btn-outline-primary btn-sm mx-auto"
                onClick={clearFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">

              {filteredSkills.map((skill) => (
                <div className="col-md-6 col-lg-4" key={skill._id}>

                  <div className="card skill-card shadow-sm border-0 rounded-3 h-100">

                    <div className="card-body d-flex flex-column p-4">

                      <h5 className="card-title fw-semibold mb-3">
                        {skill.skillName}
                      </h5>

                      <p
                        className="text-secondary mb-3"
                        style={{
                          height: "60px",
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical"
                        }}
                      >
                        {skill.description || "No description provided"}
                      </p>

                      <p className="mb-2">
                        <small>
                          <strong>Level:</strong>{" "}
                          {skill.level || "Not specified"}
                        </small>
                      </p>

                      <p className="mb-3 text-dark">
                        👤 <small>
                          {skill.user?.name || "Unknown"}
                          {skill.user?.email && ` (${skill.user.email})`}
                        </small>
                      </p>

                      <div className="mt-auto d-flex flex-wrap gap-2">

                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => setSelectedSkill(skill)}
                        >
                          See More
                        </button>

                        <button
                          className="btn btn-outline-success btn-sm"
                          onClick={() => handleRequest(skill._id)}
                        >
                          Request to Learn
                        </button>

                      </div>

                    </div>
                  </div>

                </div>
              ))}

            </div>
          )}

          {/* Skill Details Modal */}
          {selectedSkill && (
            <div
              className="modal show d-block"
              tabIndex="-1"
              role="dialog"
              style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
              onClick={() => setSelectedSkill(null)}
            >
              <div
                className="modal-dialog modal-dialog-centered"
                role="document"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-content border-0 shadow rounded-3">

                  <div className="modal-header bg-light">
                    <h5 className="modal-title text-primary fw-bold">
                      {selectedSkill.skillName}
                    </h5>

                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setSelectedSkill(null)}
                    ></button>
                  </div>

                  <div className="modal-body p-4">

                    <h6 className="text-primary">Description</h6>
                    <p style={{
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere"
                    }}>
                      {selectedSkill.description || "No description provided"}
                    </p>

                    <hr />

                    <h6 className="text-primary">Skill Level</h6>
                    <p>{selectedSkill.level || "Not specified"}</p>

                    <hr />

                    <h6 className="text-primary">Skill Teacher</h6>

                    <p className="mb-1">
                      <strong>Name:</strong>{" "}
                      {selectedSkill.user?.name || "Unknown"}
                    </p>

                    <p className="mb-1">
                      <strong>Email:</strong>{" "}
                      {selectedSkill.user?.email || "Not available"}
                    </p>

                  </div>

                  <div className="modal-footer">

                    <button
                      className="btn btn-secondary"
                      onClick={() => setSelectedSkill(null)}
                    >
                      Close
                    </button>

                    <button
                      className="btn btn-success"
                      onClick={() => handleRequest(selectedSkill._id)}
                    >
                      Request to Learn
                    </button>

                  </div>

                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default Explore;
