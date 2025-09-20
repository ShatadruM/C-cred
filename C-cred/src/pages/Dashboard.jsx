import React from "react";
import ProjectCard from "../components/ProjectCard";

export default function Dashboard() {
  const projects = [
  {
    ProjectTitle: "Kerala Mangrove",
    uploaderName: "Alice Johnson",
    walletId: "0000001",
    Date: "23/10/24",
    GeotagImage: "https://via.placeholder.com/300x200.png?text=Kerala+Mangrove",
    TestResult: "https://example.com/testresult1.pdf",
    CarbonAbsorbed: "200 tonnes",
    History: {
      "Jan '24": 50,
      "Mar '24": 75,
      "May '24": 125,
      "Jul '24": 150
    },
  },
  {
    ProjectTitle: "Sundarbans Reforestation",
    uploaderName: "Bob Smith",
    walletId: "0000002",
    Date: "15/09/24",
    GeotagImage: "https://via.placeholder.com/300x200.png?text=Sundarbans",
    TestResult: "https://example.com/testresult2.pdf",
    CarbonAbsorbed: "350 tonnes",
    History: {
      "Feb '24": 60,
      "Apr '24": 100,
      "Jun '24": 90,
      "Aug '24": 100
    },
  },
  {
    ProjectTitle: "Goa Coastal Forest",
    uploaderName: "Charlie Lee",
    walletId: "0000003",
    Date: "05/11/24",
    GeotagImage: "https://via.placeholder.com/300x200.png?text=Goa+Coastal",
    TestResult: "https://example.com/testresult3.pdf",
    CarbonAbsorbed: "180 tonnes",
    History: {
      "Jan '24": 30,
      "Mar '24": 50,
      "May '24": 40,
      "Jul '24": 60
    },
  }
];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Projects Dashboard
      </h1>
      <div className="flex flex-col space-y-4 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
}
