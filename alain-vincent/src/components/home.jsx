import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa'
import photo_profile from '../images/profil.jpg'
import { useTranslation } from "react-i18next";

function Home() {
    const { t } = useTranslation();
    return (
        <section className="flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 justify-between items-center">

                {/* Left side*/}
                <div className="space-y-4 mb-8 md:mb-0">
                    <h1 className="text-4xl sm:text-3xl md:text-4xl font-medium text-center md:text-left">
                        {t("hero.greeting")}<span className="text-indigo-600">Alain Vincent</span>
                    </h1>
                    <p className="text-2xl max-w-lg text-center md:text-left">
                        {t("hero.description")}
                    </p>
                    <div className="flex justify-center md:justify-start gap-4 pt-4">
                        <a
                            href="#contact"
                            className="p-2 md:px-4 md:py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition duration-300"
                        >
                            {t("hero.contact")}
                        </a>
                        <a
                            href="./document/CV_RAZAFIMANDIMBY_Mamihasina_Alain_Vincent.pdf"
                            download
                            className="disabled p-2 md:px-4 md:py-3 border border-indigo-600 text-indigo-600 font-medium rounded-lg hover:border-indigo-50 transition duration-300 flex gap-2 items-center"
                        >
                            <FaFileDownload /> {t("hero.downloadResume")}
                        </a>
                    </div>
                    <div className="flex gap-4 pt-6">
                        <a
                            href="https://github.com/R02q00"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-indigo-700 transition duration-300"
                            aria-label="GitHub"
                        >
                            <FaGithub size={24} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/alain-razafimandimby"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-indigo-700 transition duration-300"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={24} />
                        </a>
                    </div>
                </div>

                {/* Right side*/}
                <div className="flex justify-center md:justify-end">
                    <div className="relative">
                        <img
                            src={photo_profile}
                            alt={t("hero.profileAlt")}
                            className="move-top max-w-xs object-cover rounded-2xl"
                        />
                        <div className="absolute -z-10 w-[320px] h-full bg-indigo-100 rounded-2xl top-3 left-3 lg:top-4 lg:left-4"/>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Home
