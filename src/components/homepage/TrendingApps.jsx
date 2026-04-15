import React from "react";
import Link from "next/link";
import AppCard from "../UI/AppCard";

const appsPromise = async () => {
  const res = await fetch("http://localhost:3000/data.json", {
    cache: "force-cache", // ✅ FIX
  });
  return res.json();
};

const TrendingApps = async ( { from = "homepage" } ) => {
  const apps = await appsPromise();

  return (
    <div className="container mx-auto my-[60px]">
      <div className="mb-8 text-center">
        <h2 className="font-bold text-4xl">
          {from === "homepage" ? "Trending apps" : "All Apps"}
        </h2>
      </div>

   <div className="grid grid-cols-3 gap-5">
  {(from === "homepage" ? apps.slice(0, 6) : apps).map((app) => (
    <AppCard app={app} key={app.id} />
  ))}
</div>

      <div className="text-center mt-4">
        <Link href={from === "homepage" ? "/apps" : "/"}>
          <button className="btn bg-purple-500 text-white">
            {from === "homepage" ? "View All" : "Back Home"}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;