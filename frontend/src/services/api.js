import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});


export const getTasks = (filter) => {
  if (filter === "all") return API.get("/tasks/");
  return API.get(`/tasks/?completed=${filter}`);
};

// POST
export const createTask = async (data) => {
  return await API.post("/tasks/", data);
};

// PATCH
export const updateTask = async (id, data) => {
  return await API.patch(`/tasks/${id}/`, data);
};

// DELETE
export const deleteTask = async (id) => {
  return await API.delete(`/tasks/${id}/`);
};