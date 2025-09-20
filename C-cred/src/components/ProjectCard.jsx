import React from "react";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => setExpanded(!expanded);

  return (
    <div className="bg-gray-800 text-white shadow-md rounded-xl p-4">
      <div className="flex justify-between items-center cursor-pointer" onClick={toggleExpand}>
        <div>
          <h2 className="text-xl font-semibold">{project.ProjectTitle}</h2>
          <p className="text-sm text-gray-300">Uploader: {project.uploaderName}</p>
          <p className="text-sm text-gray-300">Wallet ID: {project.walletId}</p>
          <p className="text-sm text-gray-300">Date: {project.Date}</p>
        </div>
        {expanded ? <ChevronUp /> : <ChevronDown />}
      </div>

      {expanded && (
        <div className="mt-4 space-y-4">
          <div>
            <h3 className="font-semibold">Geotag Image</h3>
            <img src={project.GeotagImage} alt="GeoTag" className="rounded-lg mt-2 w-full max-h-64 object-cover" />
          </div>

          <div>
            <h3 className="font-semibold">Test Result</h3>
            <a href={project.TestResult} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
              View PDF
            </a>
          </div>

          <div>
            <h3 className="font-semibold">Carbon Absorbed</h3>
            <p>{project.CarbonAbsorbed}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">History</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={Object.entries(project.History).map(([date, value]) => ({ date, value }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="date" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-end space-x-4">
            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg">Accept</button>
            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg">Reject</button>
          </div>
        </div>
      )}
    </div>
  );
}
