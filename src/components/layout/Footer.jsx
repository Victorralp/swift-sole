import { copy } from '../../utils/constants';
import { navLinks } from '../../utils/constants';

const Footer = () => {
  const footerLinks = {
    company: ['About', 'Careers', 'Press', 'Blog'],
    support: ['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact'],
    community: ['Discord', 'Twitter', 'Instagram', 'Reddit'],
  };

  return (
    <footer className="bg-secondary border-t border-border mt-24">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-accent mb-4">
              {copy.footer.company}
            </h3>
            <p className="text-text-secondary text-sm mb-4">
              {copy.footer.tagline}
            </p>
            <p className="text-muted text-sm">{copy.footer.copyright}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-text-secondary hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Community</h4>
            <ul className="space-y-2">
              {footerLinks.community.map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-text-secondary hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
