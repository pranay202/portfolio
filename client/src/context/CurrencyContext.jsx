import React, { createContext, useState, useEffect, useContext } from "react";
import { ClientIPContext } from "./ClientIPContext";

export const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
    const clientIP = useContext(ClientIPContext); // Access the client IP from ClientIPContext
    const [currencySymbol, setCurrencySymbol] = useState("QAR"); // Default to USD
    const [country, setCountry] = useState(""); // Detected country
    const [loading, setLoading] = useState(true); // Add loading state

    useEffect(() => {
        if (!clientIP) return; // Ensure clientIP is available before proceeding

        const fetchCurrency = async () => {
            console.log("Triggered useEffect with clientIP:", clientIP); // Debug log
            try {
                // Retrieve cached data
                const cachedData = JSON.parse(localStorage.getItem("currencyCache")) || {};
                const { cachedIP, cachedCountry, lastFetched } = cachedData;

                // Refresh data if IP changes or cache is stale (TTL: 24 hours)
                const now = Date.now();
                const isCacheValid = cachedIP === clientIP && lastFetched && now - lastFetched < 24 * 60 * 60 * 1000;

                if (isCacheValid) {
                    console.log("Using cached country data:", cachedCountry); // Debug log
                    setCountry(cachedCountry);
                    updateCurrencySymbol(cachedCountry);
                } else {
                    console.log("Fetching new country data for IP:", clientIP); // Debug log
                    const ipInfoURL = `https://ipinfo.io/${clientIP}?token=6e2f5a1e867b87`;
                    const response = await fetch(ipInfoURL);
                    if (!response.ok) throw new Error("Failed to fetch country data");
                    const data = await response.json();

                    const detectedCountry = data.country || "QA"; // Default to US
                    localStorage.setItem(
                        "currencyCache",
                        JSON.stringify({
                            cachedIP: clientIP,
                            cachedCountry: detectedCountry,
                            lastFetched: now,
                        })
                    );
                    setCountry(detectedCountry);
                    updateCurrencySymbol(detectedCountry);
                }
            } catch (error) {
                console.error("Error fetching country data:", error);
                setCurrencySymbol("QAR"); // Fallback to USD on error
                setCountry("QA"); // Set country to US on error
            } finally {
                setLoading(false); // Set loading to false after data is fetched
              }
        };

        fetchCurrency();
    }, [clientIP]); // Re-run when clientIP changes

    const updateCurrencySymbol = (country) => {
        switch (country) {
            case "IN":
                setCurrencySymbol("₹"); // India
                break;
            case "QA":
                setCurrencySymbol("QAR"); // Qatar
                break;
            default:
                setCurrencySymbol("$"); // Default to USD for all other countries
        }
    };

    return (
        <CurrencyContext.Provider value={{ currencySymbol, country, loading }}>
            {children}
        </CurrencyContext.Provider>
    );
};
