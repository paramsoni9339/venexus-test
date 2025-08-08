import Image from "next/image";
import Link from "next/link";
import CustomIcon from "../../../utilities/font-awesome/page";

interface SocialLink {
  platform: "facebook" | "twitter" | "linkedin" | "github";
  url: string;
}

interface Founder {
  name: string;
  position: string;
  imageUrl: string;
  bio: string;
  socialLinks: SocialLink[];
  education: string;
  achievements: string[];
}

const founders: Founder[] = [
  {
    name: "Asinth Sanjo J M",
    position: "CEO & Co-Founder",
    imageUrl: "/assets/img/dark-team-1.jpg",
    bio: "Jane Doe is a visionary leader with over 15 years of experience in the tech industry. She has successfully led multiple startups to acquisition and is passionate about creating innovative solutions that make a positive impact on people's lives. Jane's expertise lies in strategic planning, team building, and product development.",
    socialLinks: [
      { platform: "twitter", url: "https://twitter.com/janedoe" },
      { platform: "linkedin", url: "https://linkedin.com/in/janedoe" },
    ],
    education:
      "MBA from Harvard Business School, BS in Computer Science from MIT",
    achievements: [
      "Named in Forbes 30 Under 30 in Technology",
      "Awarded 'Innovator of the Year' by Tech Magazine in 2022",
      "Holds 3 patents in AI and machine learning",
    ],
  },
  {
    name: "John Smith",
    position: "CTO & Co-Founder",
    imageUrl: "/assets/img/dark-team-4.jpg",
    bio: "John Smith is a seasoned technologist and innovator with a deep passion for cutting-edge technologies. With a background in software engineering and artificial intelligence, John has been at the forefront of developing scalable, high-performance systems. His vision and technical leadership have been instrumental in shaping our company's technological direction.",
    socialLinks: [
      { platform: "github", url: "https://github.com/johnsmith" },
      { platform: "linkedin", url: "https://linkedin.com/in/johnsmith" },
    ],
    education:
      "PhD in Computer Science from Stanford University, MS in AI from Carnegie Mellon University",
    achievements: [
      "Published over 20 research papers in top-tier computer science conferences",
      "Keynote speaker at WebSummit 2023",
      "Open source contributor to several major projects including TensorFlow",
    ],
  },
];

export default function FounderSection() {
  return (
    <>
      <section id="founder-section" className="section">
        {/* Section Title */}
        <div className="col-md-6 container section-title" data-aos="fade-up">
          <h2>Team</h2>
          <p>
            Our team at Venexus Global Capital is dedicated to working
            collaboratively, bringing fresh ideas and a commitment to delivering
            innovative, client-focused solutions.
          </p>
        </div>
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {founders.map((founder, index) => (
              <div
                key={index}
                className="flex flex-col lg:flex-row items-center lg:items-start gap-12"
              >
                <div className="w-full lg:w-1/3">
                  <div className="team-item team-item--grayscaled">
                    <div className="img-holder">
                      {/* LinkedIn Icon (Top-Right Corner) */}
                      <Link
                        href="https://www.linkedin.com/in/asinthsanjojm"
                        target="_blank"
                        className="linkedin-icon"
                        rel="noopener noreferrer"
                      >
                        <CustomIcon name="linkedin" />
                      </Link>
                      <Image
                        className="img-bg object-cover"
                        src={founder.imageUrl || "/placeholder.svg"}
                        alt={founder.name}
                        fill
                      />
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-2/3 space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{founder.name}</h3>
                    <p className="text-xl text-gray-600">{founder.position}</p>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{founder.bio}</p>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">Education</h4>
                    <p className="text-gray-700">{founder.education}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      Notable Achievements
                    </h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {founder.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
