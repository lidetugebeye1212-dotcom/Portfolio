import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-teal-400/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="03. Featured Projects"
          title="Selected Engineering Work"
          subtitle="Production-minded applications solving real operational problems—from municipal utility platforms to automated Telegram assistants."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
