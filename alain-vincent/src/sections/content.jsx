import Home from "../components/home.jsx";
import Story from "../components/story.jsx";
import Skills from "../components/skills.jsx";
import Project from "../components/projetct.jsx";
import Contact from "../components/contact.jsx";

export default function Content() {
    const content = [
        { id: "education", element: <Story /> },
        { id: "projets", element: <Project /> },
        { id: "competences", element: <Skills /> }
    ]
    return (
        <>
            <section id="home" className="min-h-screen flex items-center justify-center">
                <Home />
            </section>
            {
                content.map((value, i) => (
                    <section key={i} id={`${value.id}`} className="lg:mx-auto px-6 pt-20">
                        {value.element}
                    </section>
                ))
            }
            <section id="contact" className="mx-auto pt-20 pb-5 px-6">
                <Contact />
            </section>
        </>
    );
}