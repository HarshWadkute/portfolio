import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import PortfolioContent from "@/components/PortfolioContent";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  let projects = [];
  try {
    await connectToDatabase();
    const data = await Project.find({}).sort({ createdAt: -1 });
    projects = JSON.parse(JSON.stringify(data));
  } catch (error) {
    console.error("Failed to fetch projects:", error);
  }

  return (
    <main>
      <PortfolioContent projects={projects} />
    </main>
  );
}
