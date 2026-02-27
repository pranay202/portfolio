import { useState, useEffect, useRef, useContext } from "react";
import { ClientIPContext } from "../context/ClientIPContext";

const regions = [
  {
    value: "india",
    label: "India",
    flag: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
  },
  {
    value: "qatar",
    label: "Qatar",
    flag: "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Qatar.svg",
  },
];

export default function RegionDropdown() {
  const clientIP = useContext(ClientIPContext);

  const [selected, setSelected] = useState("india");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Cookie helpers
  const setCookie = (name, value, hours) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + hours * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
  };

  const getCookie = (name) => {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i].trim();
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  };

  /* ---------------------------------------------------
     1️⃣ ENV DETECTION (LOCAL / STAGING / PROD)
  ---------------------------------------------------- */
  const hostname = window.location.hostname;
  const port = window.location.port;
  const pathname = window.location.pathname;

  const ENV =
    hostname === "localhost"
      ? "local"
      : hostname.startsWith("staging.")
        ? "staging"
        : "prod";

  /* ---------------------------------------------------
     2️⃣ INITIAL REGION FROM HOSTNAME (ON LOAD)
  ---------------------------------------------------- */
  useEffect(() => {
    let detectedRegion = "india";

    if (ENV === "local") {
      detectedRegion = port === "5174" ? "qatar" : "india";
    } else if (ENV === "staging") {
      if (hostname.includes(".qatar.")) detectedRegion = "qatar";
      else if (hostname.includes(".india.")) detectedRegion = "india";
    } else {
      if (
        hostname === "qatar.dkrajjewels.com" ||
        hostname.includes(".qatar.") ||
        hostname.endsWith(".qa")
      )
        detectedRegion = "qatar";
      else detectedRegion = "india";
    }
    setCookie("region", detectedRegion, 24);
    setSelected(detectedRegion);
  }, []);

  /* ---------------------------------------------------
     3️⃣ IP-BASED AUTO REDIRECT (RUNS ONCE)
  ---------------------------------------------------- */
  useEffect(() => {
    // ❌ Do not override manual selection
    if (getCookie("region_manual")) return;

    // ❌ Run only if cookie doesn't exist (expires in 24 hours)
    if (getCookie("region_auto_detected")) return;

    const detectByIP = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();

        const ipRegion = data?.country === "QA" ? "qatar" : "india";

        setCookie("region", ipRegion, 24);
        setCookie("region_auto_detected", "true", 24);
        setSelected(ipRegion);

        redirectToRegion(ipRegion);
      } catch (err) {
        console.error("IP detection failed", err);
      }
    };

    detectByIP();
  }, [clientIP]);

  /* ---------------------------------------------------
     4️⃣ REDIRECT LOGIC (NO MIXING ENV)
  ---------------------------------------------------- */
  const redirectToRegion = (value) => {
    /* ---------------- LOCAL ---------------- */
    if (ENV === "local") {
      const currentHost = `${hostname}:${port}`;
      if (value === "qatar" && currentHost !== "localhost:5174") {
        window.location.href = "http://localhost:5174";
      } else if (value === "india" && currentHost !== "localhost:5173") {
        window.location.href = "http://localhost:5173";
      }
      return;
    }

    /* ---------------- STAGING ---------------- */
    if (ENV === "staging") {
      if (value === "qatar" && hostname !== "staging.qatar.dkrajjewels.com") {
        window.location.href = `https://staging.qatar.dkrajjewels.com`;
      } else if (
        value === "india" &&
        hostname !== "staging.india.dkrajjewels.com"
      ) {
        window.location.href = `https://staging.india.dkrajjewels.com`;
      }
      return;
    }

    /* ---------------- PRODUCTION ---------------- */
    if (ENV === "prod") {
      if (value === "qatar" && hostname !== "qatar.dkrajjewels.com") {
        window.location.href = `https://qatar.dkrajjewels.com`;
      } else if (value === "india" && hostname !== "dkrajjewels.com") {
        window.location.href = `https://dkrajjewels.com`;
      }
    }
  };

  /* ---------------------------------------------------
     5️⃣ MANUAL USER SELECTION (OVERRIDE IP)
  ---------------------------------------------------- */
  const handleSelect = (value) => {
    setSelected(value);
    setCookie("region", value, 24);
    setCookie("region_manual", "true", 24);
    setOpen(false);

    redirectToRegion(value);
  };

  const currentRegion = regions.find((r) => r.value === selected);

  return (
    <div ref={dropdownRef} className="relative inline-block w-24">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full bg-white border rounded-lg px-2 py-1 shadow-sm cursor-pointer"
      >
        <div className="flex items-center space-x-2">
          <img
            src={currentRegion?.flag}
            alt={currentRegion?.label}
            className="w-5 h-3"
          />
          <span className="text-gray-700 font-semibold">
            {currentRegion?.label}
          </span>
        </div>
        <span className="text-gray-500">&#9662;</span>
      </button>

      {open && (
        <ul className="absolute mt-1 w-32 bg-white border rounded-lg shadow-lg z-10">
          {regions.map((region) => (
            <li
              key={region.value}
              onClick={() => handleSelect(region.value)}
              className="flex items-center px-2 py-1 cursor-pointer hover:bg-gray-100 space-x-2"
            >
              <img src={region.flag} alt={region.label} className="w-5 h-3" />
              <span>{region.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
