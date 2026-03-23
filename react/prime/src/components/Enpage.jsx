import { useState } from "react";
import "./Enpage.css";

const languages = [
    "Bahasa Indonesia", "Italiano", "Suomi", "العربية", "한국어",
    "Bahasa Melayu", "Magyar", "Svenska", "हिन्दी", "",
    "Dansk", "Nederlands", "Türkçe", "தமிழ்", "",
    "Deutsch", "Norsk", "Wikang Filipino", "తెలుగు", "",
    "English", "Polski", "Čeština", "ไทย", "",
    "Español", "Português (Brasil)", "Ελληνικά", "日本語", "",
    "Español Latinoamérica", "Português (Portugal)", "Русский", "简体中文", "",
    "Français", "Română", "עברית", "繁體中文", "",
];

const Enpage = ({ onClose }) => {
    const [selected, setSelected] = useState("English");

    const handleClose = () => {
        if (typeof onClose === "function") onClose(); // ✅ safety check
    };

    return (
        <div className="language-page" onClick={handleClose}>
            <div
                className="language-container"
                onClick={(e) => e.stopPropagation()} // ✅ prevent close when clicking inside
            >
                <div className="language-grid">
                    {languages.map((lang, index) => (
                        lang ? (
                            <div
                                key={index}
                                className={`language-item ${selected === lang ? "engage" : ""}`}
                                onClick={() => {
                                    setSelected(lang);
                                    onClose();
                                }}
                            >
                                {lang}
                            </div>
                        ) : (
                            <div key={index} className="language-empty" />
                        )
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Enpage;