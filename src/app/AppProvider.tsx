import { ApplicationFormData } from "@/applicationSchema";
import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
export type Application = ApplicationFormData & { id: string };
type ApplicationContextType = {
  applications: Application[];

  addApplication: (
    application: Application
  ) => void;

  updateApplication: (
    application: Application
  ) => void;

  deleteApplication: (
    id: string
  ) => void;
};
type _ = {
  children: any
}
const read = async () => {
  const ls = await AsyncStorage.getItem("applications");
  return ls === null ? [] : JSON.parse(ls);
}

const commit = async (apps: Application[]) => {
  await AsyncStorage.setItem("applications", JSON.stringify(apps));
}

export const AppContext = createContext<ApplicationContextType>({
  applications: [],
  addApplication: () => {},
  updateApplication: () => {},
  deleteApplication: () => {},
});

export const AppProvider = ({ children }: _) => {
  const [applications, setApplications] = useState<Application[]>([]);
  // CRUD func assume [] is not null and commits to AS every operation
  const addApplication = (
    application: Application
  ) => {
    setApplications(prev => [
      ...prev,
      application,
    ]);
  };
  const updateApplication = (
    application: Application
  ) => {
    setApplications(prev =>
      prev.map(a =>
        a.id === application.id
          ? application
          : a
      )
    );
  };
  const deleteApplication = (
    id: string
  ) => {
    setApplications(prev =>
      prev.filter(a => a.id !== id)
    );
  };
  useEffect(() => {
    const load = async () => {
      const _ = await read();
      setApplications(_);
    };
    load();
  }, []);
  useEffect(() => {
    commit(applications);
  }, [applications]);
  return (
    <AppContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication
      }}>
      {children}
    </AppContext.Provider>
  )
}

export default AppProvider;