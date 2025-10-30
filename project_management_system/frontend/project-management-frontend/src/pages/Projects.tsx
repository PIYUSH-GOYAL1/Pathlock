import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [name, setName] = useState("");

  async function load() {
    const res = await api.get("/projects");
    setProjects(res.data);
  }

  async function create() {
    await api.post("/projects", { name });
    setName("");
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="p-6">
      <h2 className="font-bold text-xl mb-4">Projects</h2>
      <div className="flex gap-2 mb-4">
        <input className="border p-2" placeholder="Project name" 
               value={name} onChange={e=>setName(e.target.value)} />
        <button onClick={create} className="bg-blue-600 text-white p-2 rounded">Add</button>
      </div>

      <ul className="space-y-2">
        {projects.map(p => (
          <li key={p.id} className="border p-3 rounded">
            <Link to={`/projects/${p.id}/tasks`} className="text-blue-600">{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
