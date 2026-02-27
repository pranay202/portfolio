import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();

  // Split the pathname into an array of paths
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Exclude any segments that are dynamic IDs (e.g., alphanumeric strings)
  const filteredPathnames = pathnames.filter(
    (segment) => !/^[a-zA-Z0-9]{20,}$/.test(segment) // Adjust regex if needed
  );

  return (
    <nav className="text-sm text-gray-700 my-4 ml-4 md:ml-8">
      <ul className="flex gap-2 items-center">
        {/* Home Link */}
        <li>
          <Link to="/" className="hover:underline cursive-font">
            Home
          </Link>
        </li>

        {filteredPathnames.map((value, index) => {
          const to = `/${filteredPathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === filteredPathnames.length - 1;

          return (
            <li key={to} className="flex items-center">
              <span className="mx-2">›</span>
              {isLast ? (
                <span className="text-[#b87253] font-semibold capitalize cursive-font">
                  {value}
                </span>
              ) : (
                <Link to={to} className="hover:underline capitalize cursive-font">
                  {value}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Breadcrumb;
