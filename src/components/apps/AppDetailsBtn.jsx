'use client';

import { InstallAppsContext } from "@/context/install.context";
import { useContext } from "react";
import { toast } from "react-toastify";



const AppDetailsBtn = ({ app }) => {
const { installedApps, setInstalledApps } = useContext(InstallAppsContext);


  const handleInstallNow = () => {
     setInstalledApps([...installedApps, app]);
      toast.success(`${app.title} is successfully installed!`);
};

  const isInstalled = installedApps.find(
    (installedApp) => installedApp.id === app.id,
  );
    return (
        <div>
             <button
      disabled={isInstalled ? true : false}
      className={`btn ${isInstalled ? "opacity-80" : "bg-purple-500"} text-white`}
      onClick={handleInstallNow}
    >
      Install Now
    </button>
           
        </div>
    );
};

export default AppDetailsBtn;