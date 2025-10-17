import { ClipboardList, X } from "lucide-react";
import { BackButton } from "../../components/BackButton";

export default function Page_FeeStructrure() {
    const activeCategory = {
        name: "Fee Structures",
        icon: <ClipboardList size={24} />,
        number: 22,
        children: [
            {
                name: "UG (B.Sc, B.A, B.Com, BBA, BCA, etc.)",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/UG-Govt.%20Aided%20Un-Aided%20Fee%20Structure.pdf",
            },
            {
                name: "PG (M.Sc, M.A, M.Com)",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/PG-Fee%20Structure.pdf",
            },
            {
                name: "MBA",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/MBA-Fee%20Structure.pdf",
            },
            {
                name: "MCA",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/MCA-Fee%20Structure.pdf",
            },
            {
                name: "B.Tech",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/B.Tech%20Fee%20structure.pdf",
            },
            {
                name: "Education (B.Ed, B.P.Ed, D.P.Ed, M.Ed, etc.)",
                link: "https://www.aknu.edu.in/CDC/links/cdc/FEE/Education%20Fee%20Structure.pdf",
            },
        ],
    };
    const themeColor = "#007367";
    const lightColor = "#f0f7f4";
    return (
        <main className="p-[100px_20%] pt-10">
            <BackButton className="mb-10" />
            <div className="bg-white rounded-xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                    <h3 className="text-3xl font-semibold flex items-center">
                        <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center mr-3"
                            style={{
                                backgroundColor: lightColor,
                                color: themeColor,
                            }}
                        >
                            {activeCategory.icon}
                        </div>
                        {activeCategory.name}
                    </h3>
                </div>

                <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeCategory.children.map((item, i) => (
                            <a
                                key={i}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-4 rounded-lg border border-gray-200 hover:border-teal-300 transition-colors group"
                            >
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h4 className="font-medium text-gray-800 group-hover:text-teal-700 transition-colors">
                                            {item.name}
                                        </h4>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
