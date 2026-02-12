import Tutorial from "../models/Tutorial.js";

export const getTutorials = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 0;

    const tutorials = await Tutorial.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(tutorials);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getTutorialById = async (req, res) => {
  try {
    const tutorial = await Tutorial.findById(req.params.id);

    if (!tutorial) {
      return res.status(404).json({ message: "Tutorial not found" });
    }

    res.json(tutorial);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
