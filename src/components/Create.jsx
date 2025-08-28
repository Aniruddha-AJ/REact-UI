import React, { useState } from "react";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const initial = { postProfile: "", reqExperience: 0, postTechStack: [], postDesc: "" };

const Create = () => {
  const skillSet = ["Javascript", "Java", "Python", "Django", "Rust"];
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Explicit payload without postID
    const payload = {
      postProfile: form.postProfile,
      reqExperience: Number(form.reqExperience),
      postDesc: form.postDesc,
      postTechStack: form.postTechStack
    };

    console.log("Payload being sent:", JSON.stringify(payload, null, 2));

    try {
      await axios.post("http://localhost:8080/jobPost", payload, {
        headers: { "Content-Type": "application/json" },
      });

      alert("Job added successfully!");
      setForm(initial); // reset form
      navigate("/");
    } catch (error) {
      console.error("Axios error:", error.response?.data || error.message);
      alert("Failed to add job");
    }
  };

  const handleSkillChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setForm({ ...form, postTechStack: [...form.postTechStack, value] });
    } else {
      setForm({
        ...form,
        postTechStack: form.postTechStack.filter((skill) => skill !== value),
      });
    }
  };

  return (
    <Paper sx={{ padding: "1%" }} elevation={0}>
      <Typography sx={{ margin: "3% auto" }} align="center" variant="h5">
        Create New Post
      </Typography>
      <form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Box sx={{ display: "flex", justifyContent: "center", flexDirection: "column" }}>
          <TextField
            sx={{ width: "50%", margin: "2% auto" }}
            required
            label="Job Profile"
            variant="outlined"
            value={form.postProfile}
            onChange={(e) => setForm({ ...form, postProfile: e.target.value })}
          />
          <TextField
            type="number"
            sx={{ width: "50%", margin: "2% auto" }}
            required
            label="Years of Experience"
            variant="outlined"
            value={form.reqExperience}
            onChange={(e) => setForm({ ...form, reqExperience: e.target.value })}
          />
          <TextField
            sx={{ width: "50%", margin: "2% auto" }}
            required
            multiline
            rows={4}
            label="Job Description"
            variant="outlined"
            value={form.postDesc}
            onChange={(e) => setForm({ ...form, postDesc: e.target.value })}
          />

          <Box sx={{ margin: "1% auto" }}>
            <h3>Please mention required skills</h3>
            <ul>
              {skillSet.map((name, index) => (
                <li key={index}>
                  <input
                    type="checkbox"
                    id={`skill-${index}`}
                    value={name}
                    checked={form.postTechStack.includes(name)}
                    onChange={handleSkillChange}
                  />
                  <label htmlFor={`skill-${index}`}>{name}</label>
                </li>
              ))}
            </ul>
          </Box>

          <Button sx={{ width: "50%", margin: "2% auto" }} variant="contained" type="submit">
            Submit
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Create;