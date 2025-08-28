import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from "@mui/material";

const skillSet = ["Javascript", "Java", "Python", "Django", "Rust"];

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { postID } = location.state; // get the postID passed from AllPost.js

  const [form, setForm] = useState({
    postID: null,
    postProfile: "",
    reqExperience: 0,
    postTechStack: [],
    postDesc: "",
  });

  // Fetch existing job data
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/jobPosts/${postID}`);
        setForm(response.data);
      } catch (error) {
        console.error("Failed to fetch job:", error);
        alert("Failed to load job data");
      }
    };

    fetchJob();
  }, [postID]);

  // Handle skill checkbox changes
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

  // Handle form submission (update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:8080/jobPost", form, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Job updated successfully!");
      navigate("/"); // go back to AllPost page
    } catch (error) {
      console.error("Failed to update job:", error);
      alert("Update failed");
    }
  };

  return (
    <Paper sx={{ padding: "1%" }} elevation={0}>
      <Typography sx={{ margin: "3% auto" }} align="center" variant="h5">
        Edit Job Post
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
            onChange={(e) =>
              setForm({ ...form, reqExperience: parseInt(e.target.value) })
            }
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
            <Typography variant="h6">Required Skills</Typography>
            <ul>
              {skillSet.map((skill, index) => (
                <li key={index}>
                  <input
                    type="checkbox"
                    id={`skill-${index}`}
                    value={skill}
                    checked={form.postTechStack.includes(skill)}
                    onChange={handleSkillChange}
                  />
                  <label htmlFor={`skill-${index}`}>{skill}</label>
                </li>
              ))}
            </ul>
          </Box>

          <Button
            sx={{ width: "50%", margin: "2% auto" }}
            variant="contained"
            type="submit"
          >
            Update Job
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Edit;