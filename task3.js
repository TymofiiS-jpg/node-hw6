import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  try {
    res.status(200).send("Hello, World!");
  } catch (error) {
    res.status(500).send("Server error on GET /");
  }
});

app.post("/", (req, res) => {
  try {
    const data = req.body;

    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({
        error: "No data provided in request body",
      });
    }

    res.status(200).json({
      message: "Data received successfully",
      yourData: data,
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error on POST /",
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
