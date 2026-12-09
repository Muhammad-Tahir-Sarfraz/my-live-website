import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from 'react-icons/fa'

const icons = {
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  instagram: FaInstagram,
}

export default function SocialIcon({ name }) {
  const Icon = icons[name]
  return Icon ? <Icon aria-hidden="true" size={18} /> : null
}
