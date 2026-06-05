import { useEffect, useState } from "react";
import "./index.css";

const sampleProcesses = [
  {
    id: 1,
    processName: "Invoice Follow-Up",
    department: "Finance",
    manualHoursPerWeek: 6,
    automationStatus: "Researching",
    notes:
      "Staff manually checks unpaid invoices every Friday, sends reminder emails, and updates a spreadsheet.",
  },
  {
    id: 2,
    processName: "New Customer Onboarding",
    department: "Operations",
    manualHoursPerWeek: 10,
    automationStatus: "Not Started",
    notes:
      "Staff manually sends welcome emails, service instructions, invoice details, and follow-up reminders.",
  },
];

function App() {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("automationItems");

    if (savedItems) {
      return JSON.parse(savedItems);
    }

    return sampleProcesses;
  });

  const [form, setForm] = useState({
    processName: "",
    department: "Operations",
    manualHoursPerWeek: "",
    automationStatus: "Not Started",
    notes: "",
  });

  useEffect(() => {
    localStorage.setItem("automationItems", JSON.stringify(items));
  }, [items]);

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

    const newItem = {
      id: Date.now(),
      processName: form.processName,
      department: form.department,
      manualHoursPerWeek: Number(form.manualHoursPerWeek),
      automationStatus: form.automationStatus,
      notes: form.notes,
    };

    setItems([newItem, ...items]);

    setForm({
      processName: "",
      department: "Operations",
      manualHoursPerWeek: "",
      automationStatus: "Not Started",
      notes: "",
    });
  }

  function updateStatus(id, newStatus) {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          automationStatus: newStatus,
        };
      }

      return item;
    });

    setItems(updatedItems);
  }

  function deleteItem(id) {
    const filteredItems = items.filter((item) => item.id !== id);
    setItems(filteredItems);
  }

  function resetDemoData() {
    setItems(sampleProcesses);
  }

  const totalManualHours = items.reduce((sum, item) => {
    return sum + Number(item.manualHoursPerWeek);
  }, 0);

  const estimatedHoursSaved = Math.round(totalManualHours * 0.6);

  const automatedCount = items.filter(
    (item) => item.automationStatus === "Automated"
  ).length;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <p className="text-blue-400 font-semibold mb-2">
            Business Process Automation Tool
          </p>

          <h1 className="text-4xl font-bold mb-3">
            Business Automation Dashboard
          </h1>

          <p className="text-slate-400 max-w-3xl">
            Track repetitive business tasks, estimate manual time spent, and
            identify opportunities to automate workflows.
          </p>
        </header>

        <section className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-sm">Processes Tracked</p>
            <h2 className="text-3xl font-bold mt-2">{items.length}</h2>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-sm">Manual Hours / Week</p>
            <h2 className="text-3xl font-bold mt-2">{totalManualHours}</h2>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-sm">Estimated Hours Saved</p>
            <h2 className="text-3xl font-bold mt-2">{estimatedHoursSaved}</h2>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-sm">Automated</p>
            <h2 className="text-3xl font-bold mt-2">{automatedCount}</h2>
          </div>
        </section>

        <section className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSubmit}
            className="bg-slate-900 p-6 rounded-xl border border-slate-800"
          >
            <h2 className="text-xl font-bold mb-4">Add Process</h2>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Process Name</span>
              <input
                name="processName"
                value={form.processName}
                onChange={handleChange}
                className="w-full border border-slate-700 bg-slate-950 p-2 rounded mt-1 outline-none focus:border-blue-500"
                placeholder="Invoice follow-up"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Department</span>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border border-slate-700 bg-slate-950 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>Operations</option>
                <option>Sales</option>
                <option>Finance</option>
                <option>HR</option>
                <option>IT</option>
                <option>Customer Service</option>
              </select>
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">
                Manual Hours Per Week
              </span>
              <input
                name="manualHoursPerWeek"
                type="number"
                value={form.manualHoursPerWeek}
                onChange={handleChange}
                className="w-full border border-slate-700 bg-slate-950 p-2 rounded mt-1 outline-none focus:border-blue-500"
                placeholder="6"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm font-semibold">Automation Status</span>
              <select
                name="automationStatus"
                value={form.automationStatus}
                onChange={handleChange}
                className="w-full border border-slate-700 bg-slate-950 p-2 rounded mt-1 outline-none focus:border-blue-500"
              >
                <option>Not Started</option>
                <option>Researching</option>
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
                className="w-full border border-slate-700 bg-slate-950 p-2 rounded mt-1 outline-none focus:border-blue-500"
                rows="4"
                placeholder="Describe the repetitive task..."
              />
            </label>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full font-semibold">
              Add Automation Opportunity
            </button>

            <button
              type="button"
              onClick={resetDemoData}
              className="mt-3 border border-slate-700 hover:border-blue-500 text-white px-4 py-2 rounded-lg w-full font-semibold"
            >
              Reset Demo Data
            </button>
          </form>

          <div className="lg:col-span-2 space-y-4">
            {items.length === 0 ? (
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center text-slate-500">
                No automation opportunities added yet. Add your first process
                to begin tracking time savings.
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 p-5 rounded-xl border border-slate-800"
                >
                  <div className="flex flex-col md:flex-row md:justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg">
                        {item.processName}
                      </h3>

                      <p className="text-slate-400 mt-1">{item.notes}</p>

                      <p className="text-sm text-slate-500 mt-2">
                        {item.department} | {item.manualHoursPerWeek} manual
                        hours/week
                      </p>
                    </div>

                    <span className="text-sm font-semibold bg-slate-800 px-3 py-1 rounded-full h-fit">
                      {item.automationStatus}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      "Not Started",
                      "Researching",
                      "In Progress",
                      "Automated",
                    ].map((status) => (
                      <button
                        type="button"
                        key={status}
                        onClick={() => updateStatus(item.id, status)}
                        className="border border-slate-700 hover:border-blue-500 px-3 py-1 rounded text-sm"
                      >
                        {status}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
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