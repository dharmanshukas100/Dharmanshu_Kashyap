import { motion } from 'motion/react';
import { ExternalLink, Layers } from 'lucide-react';
import { SiGithub } from "react-icons/si"
// import { cn } from '../lib/utils';

interface ProjectCardProps {
  image?: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  link: string;
  metaphor: string;
}

export default function ProjectCard({ image, title, tagline, description, stack, link, metaphor }: ProjectCardProps) {
  return (

    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card p-6 flex flex-col h-full group"
    >
      <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-brand-cyan/5 border border-white/10">

        {/* Project Preview Image */}
        {image ? (
          <img
            src={image}
            alt={`${title} project preview`}
            className="absolute inset-0 w-full h-full object-cover
        transition-transform duration-700 ease-out
        group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Layers className="text-brand-cyan/20 w-16 h-16" />
          </div>
        )}

        {/* Dark overlay for futuristic appearance */}
        <div className="absolute inset-0 bg-gradient-to-t
      from-[#050b14]/80 via-transparent to-[#050b14]/20
      opacity-70 group-hover:opacity-40 transition-opacity duration-500"
        />

        {/* Cyan glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-br
      from-brand-cyan/20 to-transparent opacity-0
      group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Holographic Label */}
        <div className="absolute top-4 right-4 px-2 py-1
      bg-brand-cyan/20 backdrop-blur-md rounded
      border border-brand-cyan/40 text-[10px]
      font-mono text-brand-cyan uppercase tracking-widest">
          {metaphor}
        </div>

      </div>

      <div className="flex-1">
        <h3 className="font-display text-xl font-bold mb-1
      group-hover:text-brand-cyan transition-colors">
          {title}
        </h3>

        <p className="text-brand-cyan/70 text-xs font-mono mb-3
      uppercase tracking-tighter">
          {tagline}
        </p>

        <p className="text-white/60 text-sm leading-relaxed mb-6 italic">
          {description}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {stack.map(tech => (
            <span
              key={tech}
              className="px-2 py-1 bg-white/5 border border-white/10
          rounded text-[10px] text-white/50 uppercase">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between
      pt-6 border-t border-white/5">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs
        text-brand-cyan hover:underline group/link">
            INITIALIZE NODE
            <ExternalLink size={14}
              className="group-hover/link:translate-x-1 transition-transform" />
          </a>

          <SiGithub size={16} className="text-white/30" />
        </div>
      </div>
    </motion.div>

  );
}
