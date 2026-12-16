import { profile } from "../../constants/site";

const SocialLinks = ({ className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {profile.socials.map(({ icon: Icon, label, link }) => (
      <a key={label} href={link} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-link">
        <Icon size={18} aria-hidden="true" />
      </a>
    ))}
  </div>
);

export default SocialLinks;
