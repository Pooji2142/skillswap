// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Link,
//   Navigate,
// } from "react-router-dom";
// import { useEffect, useState } from "react";

// import Login from "./components/Login";
// import Register from "./components/Register";
// import MySkills from "./components/MySkills";
// import Explore from "./components/Explore";
// import Learning from "./components/Learning";
// import Home from "./components/Home";
// import About from "./components/About";
// import bg from "./assets/images/bg.jpg";

// function App() {
//   const [token, setToken] = useState(null);
//   const [authReady, setAuthReady] = useState(false);

//   // ✅ stabilize token on first load
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     setToken(savedToken);
//     setAuthReady(true);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userName");
//     setToken(null);
//   };

//   if (!authReady) {
//     return (
//       <div className="text-center mt-5">
//         <h5>Loading...</h5>
//       </div>
//     );
//   }

//   const wrapperStyle = {
//     minHeight: "100vh",
//     backgroundImage: `url(${bg})`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     backgroundRepeat: "no-repeat",
//     backgroundAttachment: "fixed",
//     color: "#fff",
//   };

//   const overlayStyle = {
//     backgroundColor: "rgba(0, 0, 0, 0.6)",
//     minHeight: "100vh",
//   };

//   return (
//     <Router>
//       <nav
//         className="navbar navbar-expand-lg navbar-light fixed-top"
//         style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
//       >
//         <div className="container">
//           <Link className="navbar-brand fw-bold text-dark" to="/">
//             SkillSwap
//           </Link>

//           <div className="collapse navbar-collapse">
//             <ul className="navbar-nav me-auto">
//               <li className="nav-item">
//                 <Link className="nav-link fw-bold text-dark" to="/">
//                   Home
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link fw-bold text-dark" to="/about">
//                   About
//                 </Link>
//               </li>

//               {token && (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link fw-bold text-dark" to="/my-skills">
//                       My Skills
//                     </Link>
//                   </li>
//                   <li className="nav-item">
//                     <Link className="nav-link fw-bold text-dark" to="/explore">
//                       Explore
//                     </Link>
//                   </li>
//                   <li className="nav-item">
//                     <Link className="nav-link fw-bold text-dark" to="/learning">
//                       Learning
//                     </Link>
//                   </li>
//                 </>
//               )}
//             </ul>

//             <ul className="navbar-nav ms-auto">
//               {!token ? (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link fw-bold text-dark" to="/login">
//                       Login
//                     </Link>
//                   </li>
//                   <li className="nav-item">
//                     <Link className="nav-link fw-bold text-dark" to="/register">
//                       Register
//                     </Link>
//                   </li>
//                 </>
//               ) : (
//                 <li className="nav-item">
//                   <button
//                     className="btn btn-outline-dark btn-sm fw-bold"
//                     onClick={handleLogout}
//                   >
//                     Logout
//                   </button>
//                 </li>
//               )}
//             </ul>
//           </div>
//         </div>
//       </nav>

//       <div style={wrapperStyle}>
//         <div style={overlayStyle}>
//           <div style={{ paddingTop: "70px" }} className="container mt-4">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/about" element={<About />} />

//               <Route
//                 path="/login"
//                 element={!token ? <Login setToken={setToken} /> : <Navigate to="/my-skills" />}
//               />
//               <Route
//                 path="/register"
//                 element={!token ? <Register setToken={setToken} /> : <Navigate to="/my-skills" />}
//               />

//               <Route
//                 path="/my-skills"
//                 element={token ? <MySkills /> : <Navigate to="/login" />}
//               />
//               <Route
//                 path="/explore"
//                 element={token ? <Explore /> : <Navigate to="/login" />}
//               />
//               <Route
//                 path="/learning"
//                 element={token ? <Learning /> : <Navigate to="/login" />}
//               />

//               <Route path="*" element={<Navigate to="/" />} />
//             </Routes>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;





import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import Login from "./components/Login";
import Register from "./components/Register";
import MySkills from "./components/MySkills";
import Explore from "./components/Explore";
import Learning from "./components/Learning";
import Home from "./components/Home";
import About from "./components/About";
import Profile from "./components/Profile";
import bg from "./assets/images/bg.jpg";

function App() {
  const [token, setToken] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
    setAuthReady(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setToken(null);
  };

  if (!authReady) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const wrapperStyle = {
    minHeight: "100vh",
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    color: "#fff",
  };

  const overlayStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    minHeight: "100vh",
  };

  return (
    <Router>
      <style>
        {`
          .navbar-nav .nav-link {
            transition: transform 0.2s ease, color 0.2s ease;
            display: inline-block;
          }

          .navbar-nav .nav-link:hover {
            transform: scale(1.12);
            color: #0d6efd !important;
          }
        `}
      </style>

      <nav
        className="navbar navbar-expand-lg navbar-light fixed-top shadow-sm"
        style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
      >
        <div className="container">
          <Link className="navbar-brand fw-bold text-dark" to="/">
            SkillSwap
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link fw-bold text-dark px-3" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fw-bold text-dark px-3" to="/about">
                  About
                </Link>
              </li>

              {token && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link fw-bold text-dark px-3" to="/my-skills">
                      My Skills
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link fw-bold text-dark px-3" to="/explore">
                      Explore
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link fw-bold text-dark px-3" to="/learning">
                      Learning
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <ul className="navbar-nav ms-auto align-items-center">
              {!token ? (
                <>
                  <li className="nav-item">
                    <Link
                      className="btn btn-outline-primary btn-sm fw-bold me-2"
                      to="/login"
                    >
                      Login
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link
                      className="btn btn-primary btn-sm fw-bold"
                      to="/register"
                    >
                      Register
                    </Link>
                  </li>
                </>
              ) : (
                <li className="nav-item dropdown">
                  <button
                    className="btn border-0 rounded-circle p-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    title="Account"
                    style={{
                      width: "42px",
                      height: "42px",
                      backgroundColor: "#e8efff",
                      color: "#2457bd",
                      fontSize: "22px",
                    }}
                  >
                    <i className="bi bi-person-circle"></i>
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end shadow">
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <i className="bi bi-person me-2"></i>
                        My Profile
                      </Link>
                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <div style={wrapperStyle}>
        <div style={overlayStyle}>
          <div
            style={{ paddingTop: "70px" }}
            className="container mt-4"
          >
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/about" element={<About />} />

              <Route
                path="/login"
                element={
                  token ? (
                    <Navigate to="/my-skills" />
                  ) : (
                    <Login setToken={setToken} />
                  )
                }
              />

              <Route
                path="/register"
                element={
                  token ? <Navigate to="/my-skills" /> : <Register />
                }
              />

              <Route
                path="/profile"
                element={
                  token ? <Profile /> : <Navigate to="/login" />
                }
              />

              <Route
                path="/my-skills"
                element={
                  token ? <MySkills /> : <Navigate to="/login" />
                }
              />

              <Route
                path="/explore"
                element={
                  token ? <Explore /> : <Navigate to="/login" />
                }
              />

              <Route
                path="/learning"
                element={
                  token ? <Learning /> : <Navigate to="/login" />
                }
              />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;

