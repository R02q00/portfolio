import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import p_home from '../images/portefolio.png'
import d_home from '../images/device-flow-home.png'
import s_home from '../images/securite-web1.png'
import n_login from '../images/nero-login.png'
import w_switch from '../images/webcam_switch.png'
import jc_landingpage from '../images/jc.png'
import chrometa from '../images/chrometa.png'
import { useTranslation } from 'react-i18next';

const Project = () => {
    const {t} = useTranslation();
    const projectList = [
        {
            photo:[jc_landingpage],
            title: "Journey Control",
            desc: t("projects.items.journeyControl.description"),
            stack: ["React.js", "Nest.js", "PostgreSQL", "Tailwind CSS"],
            link: "",
        },
        {
            photo: [p_home],
            title: "Portfolio",
            desc: t("projects.items.portfolio.description"),
            stack: ["React.js", "Tailwind CSS"],
            link: "https://github.com/R02q00/portfolio.git"
        },
        {
            photo: [n_login],
            title: "Nero",
            desc: t("projects.items.nero.description"),
            stack: ["Next.js", "PostgreSQL", "Django", "Tailwind CSS"],
            link: "https://github.com/R02q00/nero.git"
        },
        {
            photo: [d_home],
            title: "Device-Flow",
            desc: t("projects.items.deviceFlow.description"),
            stack: ["React.js", "PostgreSQL", "Node.js", "Tailwind CSS"],
            link: "https://github.com/R02q00/device-flow.git"
        },
        {
            photo: [s_home],
            title: "Web Security",
            desc: t("projects.items.webSecurity.description"),
            stack: ["Nginx", "OpenSSL"],
            link: "https://github.com/R02q00/securite-web.git"
        },
        {
            photo: [chrometa],
            title: "Chrometa",
            desc: t("projects.items.chrometa.description"),
            stack: ["Python"],
            link: "https://github.com/R02q00/chrometa.git"
        },
        {
            photo: [w_switch],
            title: "Webcam Switch",
            desc: t("projects.items.webcamSwitch.description"),
            stack: ["Python", "OpenCV", "Tkinter"],
            link: "https://github.com/R02q00/webcam-switch.git"
        }
    ];

    return (
        <div>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">{t("projects.title")}</h2>
            <div className="grid md:grid-cols-2 gap-6 py-2">
                {projectList.map((project, index) => (
                    <div
                        key={index}
                        className="max-w-xl card bg-base-100 p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-base-200 hover:border-primary/20"
                    >

                        <div className='overflow-hidden'>
                            {project.photo.map((img, index) => (
                                <img key={index} src={img} alt={`photo ${index + 1}`} className="h-full rounded-lg object-contain" />
                            ))}
                        </div>

                        <div className="card-body p-6 pt-4">
                            <h3 className="card-title text-2xl">{project.title}</h3>
                            <p className="text-base-content/70">{project.desc}</p>

                            <div className="mt-4">
                                <div className="flex flex-wrap gap-2">
                                    {project.stack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="badge badge-outline badge-sm badge-primary"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="card-actions mt-4">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-ghost btn-sm gap-2"
                                    >
                                        <FaGithub /> Code
                                    </a>
                                )}
                                {/*
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-sm gap-2"
                                    >
                                        <FaExternalLinkAlt /> Live Demo
                                    </a>
                                )}
                                */}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Project;