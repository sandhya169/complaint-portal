import React, { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend
} from "recharts";

function App() {

  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [issue, setIssue] = useState("");
  const [block, setBlock] = useState("");
  const [room, setRoom] = useState("");

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const fetchComplaints = async () => {
    const querySnapshot = await getDocs(collection(db, "complaints"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setComplaints(data);
  };

  useEffect(() => {
    if (user) fetchComplaints();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleSubmit = async () => {
    if (!name || !issue || !block || !room) {
      alert("Enter all fields");
      return;
    }

    await addDoc(collection(db, "complaints"), {
      name,
      issue,
      block,
      room,
      status: "Pending",
      timestamp: new Date(),
    });

    setName("");
    setIssue("");
    setBlock("");
    setRoom("");
    fetchComplaints();
  };

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;

  const chartData = [
    { name: "Pending", value: pending },
    { name: "Resolved", value: resolved },
  ];

  // 🎨 STYLES
  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const btnStyle = {
    padding: "10px",
    background: "#ff5722",
    color: "white",
    border: "none",
    borderRadius: "5px",
    margin: "5px",
    cursor: "pointer",
  };

  const cardStyle = {
    background: "#ff5722",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "120px",
    textAlign: "center",
    fontSize: "18px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  };

  // 🔐 LOGIN PAGE
  if (!user) {
  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "#f4f7fb"
    }}>

      {/* LEFT IMAGE */}
      <div style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#eef2ff"
      }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
          alt="hostel"
          style={{
            width: "350px",
            maxWidth: "100%"
          }}
        />
      </div>

      {/* RIGHT LOGIN */}
      <div style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>

        {/* WEBSITE NAME */}
        <h2 style={{
          position: "absolute",
          top: "30px",
          left: "30px"
        }}>
          ComplaintHub
        </h2>

        <div style={{
          background: "white",
          padding: "60px",
          borderRadius: "10px",
          width: "320px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}>

          <h3 style={{ textAlign: "center" }}>Login</h3>

          <input
            style={inputStyle}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={btnStyle} onClick={handleLogin}>
            Login
          </button>

        </div>
      </div>
    </div>
  );
}
  // 🔥 MAIN UI
  return (
    <div style={{
      fontFamily: "Arial",
      background: "linear-gradient(to right, #f8fbff, #eef2ff)",
      minHeight: "100vh"
    }}>

      {/* NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 40px",
        background: "white"
      }}>
        <h2>ComplaintHub</h2>

        <div>
          <button style={btnStyle} onClick={() => setPage("dashboard")}>Dashboard</button>
          <button style={btnStyle} onClick={() => setPage("analytics")}>Analytics</button>
          <button style={btnStyle} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "40px",
          flexWrap: "wrap"
        }}>

          {/* LEFT */}
          <div style={{ maxWidth: "400px" }}>
            <h1>
              Online <span style={{ color: "#ff5722" }}>Complaint Portal</span>
            </h1>

            <p style={{ color: "gray", marginBottom: "20px" }}>
              Submit and track complaints easily.
            </p>

            <h3>Total Complaints: {total}</h3>

            <div style={{
              background: "white",
              padding: "60px",
              borderRadius: "15px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}>
              <input style={inputStyle} placeholder="Name"
                value={name} onChange={(e)=>setName(e.target.value)} />

              <input style={inputStyle} placeholder="Complaint"
                value={issue} onChange={(e)=>setIssue(e.target.value)} />

              <input style={inputStyle} placeholder="Block"
                value={block} onChange={(e)=>setBlock(e.target.value)} />

              <input style={inputStyle} placeholder="Room"
                value={room} onChange={(e)=>setRoom(e.target.value)} />

              <button style={btnStyle} onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div style={{
            flex: 1,
            display: "flex",
            justifyContent: "center"
          }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
              alt="hostel"
              style={{ width: "400px" }}
            />
          </div>
        </div>
      )}

      {/* 📊 ANALYTICS */}
      {page === "analytics" && (
        <div style={{ padding: "30px" }}>

          <h2 style={{ textAlign: "center" }}>Complaint Analytics</h2>

          {/* CARDS */}
          <div style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px",
            flexWrap: "wrap"
          }}>
            <div style={cardStyle}>Total<br />{total}</div>
            <div style={cardStyle}>Pending<br />{pending}</div>
            <div style={cardStyle}>Resolved<br />{resolved}</div>
          </div>

          {/* CHARTS */}
          <div style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "40px",
            flexWrap: "wrap"
          }}>
            <PieChart width={300} height={300}>
              <Pie data={chartData} dataKey="value" outerRadius={100}>
                <Cell fill="#ff9800" />
                <Cell fill="#4caf50" />
              </Pie>
            </PieChart>

            <BarChart width={400} height={300} data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#2196f3" />
            </BarChart>
          </div>

          {/* RECENT */}
          <div style={{ marginTop: "40px" }}>
            <h3>Recent Complaints</h3>

            {complaints.slice(0, 5).map((c) => (
              <div key={c.id} style={{
                background: "white",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px"
              }}>
                <b>{c.name}</b> - {c.issue} ({c.status})
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}

export default App;