"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faComment,
  faComments,
  faUserCircle,
  faSearch,
  faLongArrowAltRight,
  faCalendar,
  faArrowUp,
  faChevronRight,
  faBullseye,
  faEnvelope,
  faPhone,
  faLocationDot,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faLinkedin,
  faLinkedinIn,
  faTwitter,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const icons = {
  user: faUserCircle,
  comments: faComments,
  comment: faComment,
  clock: faClock,
  search: faSearch,
  faLongArrowAltRight: faLongArrowAltRight,
  linkedin: faLinkedinIn,
  linkedin2: faLinkedin,
  facebook: faFacebookF,
  twitter: faTwitter,
  whatsapp: faWhatsapp,
  instagram: faInstagram,
  calendar: faCalendar,
  arrowUp: faArrowUp,
  chevronRight: faChevronRight,
  bullseye: faBullseye,
  envelope: faEnvelope,
  call: faPhone,
  address: faLocationDot,
  play: faPlay,
};

interface FAIconProps {
  name: keyof typeof icons;
  size?: "xs" | "sm" | "lg" | "xl" | "2xl";
  className?: string;
}

export default function CustomIcon({
  name,
  size = "sm",
  className,
}: FAIconProps) {
  return (
    <FontAwesomeIcon icon={icons[name]} size={size} className={className} />
  );
}
