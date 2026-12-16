// import { useState, useEffect } from "react";
// import { apiGet, apiPost, apiPut, apiDelete } from "../utils/api";

// const MySkills = () => {
//   const [skills, setSkills] = useState([]);
//   const [form, setForm] = useState({ skillName: "", description: "", level: "" });
//   const [editing, setEditing] = useState(null);

//   const fetchSkills = async () => {
//     try {
//       const data = await apiGet("/api/skills/my");
//       setSkills(data || []);
//     } catch (err) {
//       console.error("Fetch MySkills error:", err.message);
//       setSkills([]);
//     }
//   };

//   useEffect(() => { fetchSkills(); }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editing) {
//         await apiPut(`/api/skills/${editing._id}`, form);
//         setEditing(null);
//       } else {
//         await apiPost("/api/skills", form);
//       }
//       setForm({ skillName: "", description: "", level: "" });
//       fetchSkills();
//     } catch (err) {
//       console.error("MySkills submit error:", err.message);
//       alert("Failed to save skill");
//     }
//   };

//   const handleEdit = (s) => {
//     setEditing(s);
//     setForm({ skillName: s.skillName, description: s.description, level: s.level });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this skill?")) return;
//     try {
//       await apiDelete(`/api/skills/${id}`);
//       fetchSkills();
//     } catch (err) {
//       console.error("Delete skill error:", err.message);
//       alert("Failed to delete skill");
//     }
//   };

//   return (
//     <div className="mt-4">
//       <h2 className="text-primary mb-4">My Skills</h2>

//       <form className="row g-2 mb-4" onSubmit={handleSubmit}>
//         <div className="col-md-3">
//           <input
//             placeholder="Skill Name"
//             className="form-control"
//             value={form.skillName}
//             onChange={(e) => setForm({ ...form, skillName: e.target.value })}
//             required
//           />
//         </div>
//         <div className="col-md-3">
//           <input
//             placeholder="Description"
//             className="form-control"
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />
//         </div>
//         <div className="col-md-3">
//           <input
//             placeholder="Level"
//             className="form-control"
//             value={form.level}
//             onChange={(e) => setForm({ ...form, level: e.target.value })}
//           />
//         </div>
//         <div className="col-md-3">
//           <button className="btn btn-primary w-100" type="submit">
//             {editing ? "Update Skill" : "Add Skill"}
//           </button>
//         </div>
//       </form>

//       <div className="row">
//         {skills.map((s) => (
//           <div className="col-md-4 mb-3" key={s._id}>
//             <div className="card shadow-sm">
//               <div className="card-body">
//                 <h5>{s.skillName}</h5>
//                 <p>{s.description}</p>
//                 <small className="text-muted">{s.level}</small>
//                 <div className="mt-2">
//                   <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(s)}>Edit</button>
//                   <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s._id)}>Delete</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MySkills;




import { useState, useEffect } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "../utils/api";

const skillOptions = [
  "Java",
  "Python",
  "C",
  "C++",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Spring Boot",
  "PHP",
  "Angular",
  "SQL",
  "Data Structures",
  "Problem Solving",
  "Git",
  "AWS",
  "Others"
];

const levels = ["Beginner", "Intermediate", "Advanced", "Expert"];

const MySkills = () => {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({
    skillName: "",
    description: "",
    level: ""
  });
  const [editing, setEditing] = useState(null);
  const [customSkill, setCustomSkill] = useState(false);

  const fetchSkills = async () => {
    try {
      const data = await apiGet("/api/skills/my");
      setSkills(data || []);
    } catch (err) {
      console.error("Fetch MySkills error:", err.message);
      setSkills([]);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleSkillChange = (e) => {
    const value = e.target.value;

    if (value === "Others") {
      setCustomSkill(true);
      setForm({ ...form, skillName: "" });
    } else {
      setCustomSkill(false);
      setForm({ ...form, skillName: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await apiPut(`/api/skills/${editing._id}`, form);
        setEditing(null);
      } else {
        await apiPost("/api/skills", form);
      }

      setForm({ skillName: "", description: "", level: "" });
      setCustomSkill(false);
      fetchSkills();
    } catch (err) {
      console.error("MySkills submit error:", err.message);
      alert("Failed to save skill");
    }
  };

  const handleEdit = (s) => {
    setEditing(s);

    const exists = skillOptions.includes(s.skillName);

    setCustomSkill(!exists);
    setForm({
      skillName: s.skillName,
      description: s.description || "",
      level: s.level || ""
    });
  };

  const handleCancel = () => {
    setEditing(null);
    setCustomSkill(false);
    setForm({ skillName: "", description: "", level: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this skill?")) return;

    try {
      await apiDelete(`/api/skills/${id}`);
      fetchSkills();
    } catch (err) {
      console.error("Delete skill error:", err.message);
      alert("Failed to delete skill");
    }
  };

  return (
    <div className="mt-4">
      <h2 className="text-primary mb-4">My Skills</h2>

      <form className="row g-2 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <select
            className="form-select"
            value={customSkill ? "Others" : form.skillName}
            onChange={handleSkillChange}
            required
          >
            <option value="">Select Skill</option>
            {skillOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {customSkill && (
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Enter your skill"
              className="form-control"
              value={form.skillName}
              onChange={(e) =>
                setForm({ ...form, skillName: e.target.value })
              }
              required
            />
          </div>
        )}

        <div className="col-md-3">
          <input
            placeholder="Description"
            className="form-control"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={form.level}
            onChange={(e) =>
              setForm({ ...form, level: e.target.value })
            }
            required
          >
            <option value="">Select Level</option>
            {levels.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <button className="btn btn-primary w-100" type="submit">
            {editing ? "Update Skill" : "Add Skill"}
          </button>
        </div>

        {editing && (
          <div className="col-md-3">
            <button
              type="button"
              className="btn btn-secondary w-100"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        )}
      </form>

      <div className="row">
        {skills.map((s) => (
          <div className="col-md-4 mb-3" key={s._id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5>{s.skillName}</h5>
                <p>{s.description}</p>
                <small className="text-muted">{s.level}</small>

                <div className="mt-2">
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEdit(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(s._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MySkills;
