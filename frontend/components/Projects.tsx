"use client";
import { useEffect, useState } from "react";

type Project = {
  id: number;
  title: string;
  tech: string;
  description: string;
};

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <section className="p-10 bg-gray-900 text-gray-100">
      <h2 className="text-3xl font-bold text-white">Projects</h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map(p => (
          <div
            key={p.id}
            className="bg-gray-800 p-5 rounded-lg border border-gray-700"
          >
            <h3 className="font-semibold text-xl text-white">
              {p.title}
            </h3>

            <p className="text-sm text-blue-400">
              {p.tech}
            </p>

            <p className="mt-2 text-gray-300">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
