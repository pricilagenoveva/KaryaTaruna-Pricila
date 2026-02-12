import Tutorial from "../models/Tutorial.js";
import tutorials from "../data/tutorialData.js";

const seedTutorials = async () => {
  try {
    await Tutorial.deleteMany();
    await Tutorial.insertMany(tutorials);
    console.log("✅ Tutorial data seeded");
  } catch (error) {
    console.error("❌ Seeder error:", error);
  }
};

export default seedTutorials;
