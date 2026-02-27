import { Link } from "react-router-dom";

const categoriesList = [
    { label: "Shop", name: "" },
    { label: "Best Seller", name: "best-sellers" },
    { label: "Rings", name: "rings" },
    { label: "Earrings", name: "earrings" },
    { label: "Bangles", name: "bangles" },
];

export const CategoriesNavigationList = () => {
    return (
        <>
            <div className="mx-auto mt-3">
                {categoriesList.map((e, i) => (
                    <Link
                        to={`/shop/${e.name}`}
                        className="heading-font text-sm md:text-md mx-3 animated-underline"
                        key={e.name}
                    >
                        {e.label}
                    </Link>
                ))}
            </div>
        </>
    );
};
