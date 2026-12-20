import { createContext, useContext, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "careertrack.applications.v1";
const STATUSES = ["Applied", "Assessment", "Interview", "Offered", "Rejected"];

const initialApplications = [
  {
    id: 1,
    initials: "G",
    company: "Google",
    role: "Frontend Developer",
    location: "Bangalore",
    appliedDate: "Dec 18, 2026",
    status: "Interview",
  },
  {
    id: 2,
    initials: "I",
    company: "Infosys",
    role: "System Engineer",
    location: "Pune",
    appliedDate: "Dec 16, 2026",
    status: "Applied",
  },
  {
    id: 3,
    initials: "T",
    company: "TCS",
    role: "Software Engineer",
    location: "Mumbai",
    appliedDate: "Dec 14, 2026",
    status: "Assessment",
  },
  {
    id: 4,
    initials: "A",
    company: "Accenture",
    role: "Associate Developer",
    location: "Hyderabad",
    appliedDate: "Dec 12, 2026",
    status: "Rejected",
  },
  {
    id: 5,
    initials: "D",
    company: "Deloitte",
    role: "Analyst",
    location: "Gurugram",
    appliedDate: "Dec 10, 2026",
    status: "Applied",
  },
  {
    id: 6,
    initials: "C",
    company: "Capgemini",
    role: "Full Stack Developer",
    location: "Pune",
    appliedDate: "Dec 08, 2026",
    status: "Offered",
  },
];

const ApplicationContext = createContext(null);

const isApplicationList = (value) =>
  Array.isArray(value) &&
  value.every(
    (application) =>
      application &&
      (typeof application.id === "string" ||
        typeof application.id === "number") &&
      typeof application.company === "string" &&
      typeof application.role === "string" &&
      typeof application.location === "string" &&
      typeof application.appliedDate === "string" &&
      STATUSES.includes(application.status)
  );

const readApplications = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) return { applications: initialApplications, error: "" };

    const parsed = JSON.parse(saved);
    if (!isApplicationList(parsed)) {
      throw new Error("Saved application data has an invalid format.");
    }

    return { applications: parsed, error: "" };
  } catch (error) {
    console.error("Unable to load saved applications:", error);
    return {
      applications: initialApplications,
      error: "Saved applications could not be loaded from this browser.",
    };
  }
};

export const ApplicationProvider = ({ children }) => {
  const [stored, setStored] = useState(readApplications);
  const [storageError, setStorageError] = useState(stored.error);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(stored.applications)
      );
      setStorageError("");
    } catch (error) {
      console.error("Unable to save applications:", error);
      setStorageError("Changes could not be saved in this browser.");
    }
  }, [stored.applications]);

  const addApplication = (application) => {
    setStored((current) => ({
      ...current,
      applications: [...current.applications, application],
    }));
  };

  const updateApplicationStatus = (id, status) => {
    setStored((current) => ({
      ...current,
      applications: current.applications.map((application) =>
        application.id === id ? { ...application, status } : application
      ),
    }));
  };

  const removeApplication = (id) => {
    setStored((current) => ({
      ...current,
      applications: current.applications.filter(
        (application) => application.id !== id
      ),
    }));
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications: stored.applications,
        addApplication,
        updateApplicationStatus,
        removeApplication,
        storageError,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error("useApplications must be used within ApplicationProvider.");
  }
  return context;
};





