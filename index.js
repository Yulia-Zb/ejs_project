import express from "express";
import { axiosInstance } from "./services/axios.js";
import { fileURLToPath } from "url";
import path from "path";

const PORT = 5050;
const app = express();

const dirName = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dirName, "public")));

app.set("view engine", "ejs");

app.get("/", async (req, res) => {
  try {
    const { data } = await axiosInstance.get("/images/search");
    res.render("index", { data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/breeds", async (req, res) => {
  try {
    const { data } = await axiosInstance.get("/breeds");
    const breeds = data.slice(0, 6);
    res.render("breeds", { breeds });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/breeds/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await axiosInstance.get(`/breeds/${id}`);
    res.render("single-breed", { data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
