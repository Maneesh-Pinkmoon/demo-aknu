import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const BackButton = ({className=""}) => {
    const navigate = useNavigate();
    return (
        <button
            onClick={() => navigate(-1)}
            className={`flex items-center text-teal-700 hover:text-[#005f53] font-semibold text-base mb-2 ${className}`}
        >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
        </button>
    );
};