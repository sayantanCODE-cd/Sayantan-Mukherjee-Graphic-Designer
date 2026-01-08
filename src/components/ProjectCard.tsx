import { Link } from "react-router-dom";
import { ArrowUpRight, FolderOpen } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  index: number;
  driveLink?: string;
}

const ProjectCard = ({ title, category, image, slug, index, driveLink }: ProjectCardProps) => {
  return (
    <Link
      to={`/projects#${slug}`}
      className="group block"
      data-cursor="pointer"
    >
      <div className="relative overflow-hidden border-2 border-border bg-card shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        {/* Aspect Ratio 4:5 */}
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="absolute top-4 left-4 bg-background px-3 py-1 border-2 border-border font-mono text-sm">
          {String(index + 1).padStart(2, "0")}
        </div>
        <div className="p-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-1">
              {category}
            </p>
            <h3 className="text-xl font-bold tracking-tight">{title}</h3>
          </div>
          
          <div className="flex gap-2">
            {/* Google Drive Link Button */}
            {driveLink && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.open(driveLink, '_blank');
                }}
                className="w-10 h-10 border-2 border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
                title="View Project Visuals"
              >
                <FolderOpen size={18} />
              </button>
            )}
            
            <div className="w-10 h-10 border-2 border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;