import { useEffect, useState } from "react";
import "./index.css";

const sampleProcesses = [
  {
    id: 1,
    processName: "Weekly access review report",
    department: "IT",
    manualHoursPerWeek: 8,
    automationStatus: "Needs Automation",
    notes:
      "IT team manually reviews user access and prepares a weekly spreadsheet report.",
  },
  {
    id: 2,
    processName: "Invoice approval tracking",
    department: "Finance",
    manualHoursPerWeek: 12,
    automationStatus: "In Progress",
    notes:
      "Finance team tracks invoice approvals manually through email and spreadsheets.",
  },
  {
    id: 3,
    processName: "New employee onboarding checklist",
    department: "HR",
    manualHoursPerWeek: 5,
    automationStatus: "Manual",
    notes:
      "HR manually sends onboarding tasks, forms, and reminders to new employees.",
  },
];

function App() {
  const [processes, setProcesses] = useState(() => {
    const savedProcesses = localStorage.getItem("businessProcesses");

    if (savedProcesses) {
      return JSON.parse(savedProcesses);
    }

    return sampleProcesses;
  });

  const [form, setForm] = useState({
    processName: "",
    department: "IT",
    manualHoursPerWeek: "",
    automationStatus: "Manual",
    notes: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOption, setSortOption] = useState("Default");

  useEffect(() => {
    localStorage.setItem("businessProcesses", JSON.stringify(processes));
  }, [processes]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.processName || !form.manualHoursPerWeek || !form.notes) {
      alert("Please enter a process name, manual hours, and notes.");
      return;
    }

    const newProcess = {
      id: Date.now(),
      processName: form.processName,
      department: form.department,
      manualHoursPerWeek: Number(form.manualHoursPerWeek),
      automationStatus: form.automationStatus,
      notes: form.notes,
    };

    setProcesses([newProcess, ...processes]);

    setForm({
      processName: "",
      department: "IT",
      manualHoursPerWeek: "",
      automationStatus: "Manual",
      notes: "",
    });
  }

  function updateStatus(id, newStatus) {
    const updatedProcesses = processes.map((process) => {
      if (process.id === id) {
        return {
          ...process,
          automationStatus: newStatus,
        };
      }

      return process;
    });

    setProcesses(updatedProcesses);
  }

  function deleteProcess(id) {
    const updatedProcesses = processes.filter((process) => process.id !== id);
    setProcesses(updatedProcesses);
  }

  function resetDemoData() {
    setProcesses(sampleProcesses);
  }

  const totalProcesses = processes.length;

  const totalManualHours = processes.reduce((total, process) => {
    return total + Number(process.manualHoursPerWeek);
  }, 0);

  const estimatedHoursSaved = Math.round(totalManualHours * 0.6);

  const automatedProcesses = processes.filter(
    (process) => process.automationStatus === "Automated"
  ).length;

  const hourlyRate = 35;

  const estimatedWeeklySavings = estimatedHoursSaved * hourlyRate;

  const estimatedMonthlySavings = estimatedWeeklySavings * 4;

  const filteredProcesses = processes
    .filter((process) => {
      const matchesSearch =
        process.processName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        process.notes.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        departmentFilter === "All" || process.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        process.automationStatus === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOption === "Highest Hours") {
        return Number(b.manualHoursPerWeek) - Number(a.manualHoursPerWeek);
      }

      if (sortOption === "Lowest Hours") {
        return Number(a.manualHoursPerWeek) - Number(b.manualHoursPerWeek);
      }

      return 0;
    });

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <p className="text-blue-600 font-semibold mb-2">
            Business Workflow Tool
          </p>

          <h1 className="text-4xl font-bold mb-3">
            Business Automation Dashboard
          </h1>

          <p className="text-slate-600 max-w-3xl">
            Track manual business processes, identify automation opportunities,
            estimate time savings, and organize workflow improvement projects.
          </p>
        </header>

        <section className="grid md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm">Processes Tracked</p>
            <h2 className="text-3xl font-bold mt-2">{totalProcesses}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm">Manual Hours/Week</p>
            <h2 className="text-3xl font-bold mt-2">{totalManualHours}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm">Estimated Hours Saved</p>
            <h2 className="text-3xl font-bold mt-2">{estimatedHoursSaved}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm">Automated</p>
            <h2 className="text-3xl font-bold mt-2">{automatedProcesses}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm">Monthly Savings</p>
            <h2 className="text-3xl font-bold mt-2">
              ${estimatedMonthlySavings.toLocaleString()}
            </h2>
          </div>
        </section>

        <section className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold mb-4">
            Search, Filter & Sort Processes
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <label className="block">
              <span className="text-sm font-semibold">Search</span>
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
                placeholder="Search process or notes..."
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Department</span>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>All</option>
                <option>IT</option>
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
                <option>Sales</option>
                <option>Customer Service</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Status</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>All</option>
                <option>Manual</option>
                <option>Needs Automation</option>
                <option>In Progress</option>
                <option>Automated</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Sort</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>Default</option>
                <option>Highest Hours</option>
                <option>Lowest Hours</option>
              </select>
            </label>
          </div>
        </section>

        <section className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >
            <h2 className="text-xl font-bold mb-4">Add Business Process</h2>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Process Name</span>
              <input
                name="processName"
                value={form.processName}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
                placeholder="Weekly report creation"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Department</span>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>IT</option>
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
                <option>Sales</option>
                <option>Customer Service</option>
              </select>
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">
                Manual Hours Per Week
              </span>
              <input
                type="number"
                name="manualHoursPerWeek"
                value={form.manualHoursPerWeek}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
                placeholder="8"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Automation Status</span>
              <select
                name="automationStatus"
                value={form.automationStatus}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>Manual</option>
                <option>Needs Automation</option>
                <option>In Progress</option>
                <option>Automated</option>
              </select>
            </label>

            <label className="block mb-4">
              <span className="text-sm font-semibold">Notes</span>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2 rounded mt-1 outline-none focus:border-blue-500"
                rows="4"
                placeholder="Describe the manual process..."
              />
            </label>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full font-semibold">
              Add Process
            </button>

            <button
              type="button"
              onClick={resetDemoData}
              className="mt-3 border border-slate-300 hover:border-blue-500 text-slate-900 px-4 py-2 rounded-lg w-full font-semibold"
            >
              Reset Demo Data
            </button>
          </form>

          <div className="lg:col-span-2 space-y-4">
            {filteredProcesses.length === 0 ? (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center text-slate-500">
                No processes match your search or filters.
              </div>
            ) : (
              filteredProcesses.map((process) => (
                <div
                  key={process.id}
                  className="bg-white p-5 rounded-xl shadow-sm border border-slate-200"
                >
                  <div className="flex flex-col md:flex-row md:justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg">
                        {process.processName}
                      </h3>

                      <p className="text-slate-600 mt-1">{process.notes}</p>

                      <p className="text-sm text-slate-500 mt-2">
                        Department: {process.department}
                      </p>

                      <p className="text-sm text-slate-500">
                        Manual Hours/Week: {process.manualHoursPerWeek}
                      </p>

                      <p className="text-sm text-slate-500">
                        Priority Score:{" "}
                        {Number(process.manualHoursPerWeek) >= 10
                          ? "High"
                          : Number(process.manualHoursPerWeek) >= 5
                          ? "Medium"
                          : "Low"}
                      </p>

                      <p className="text-sm text-slate-500">
                        Estimated Weekly Savings: $
                        {Math.round(
                          Number(process.manualHoursPerWeek) * 0.6 * hourlyRate
                        ).toLocaleString()}
                      </p>
                    </div>

                    <span className="text-sm font-semibold bg-slate-100 px-3 py-1 rounded-full h-fit">
                      {process.automationStatus}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      "Manual",
                      "Needs Automation",
                      "In Progress",
                      "Automated",
                    ].map((status) => (
                      <button
                        type="button"
                        key={status}
                        onClick={() => updateStatus(process.id, status)}
                        className="border border-slate-300 hover:border-blue-500 px-3 py-1 rounded text-sm"
                      >
                        {status}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => deleteProcess(process.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;