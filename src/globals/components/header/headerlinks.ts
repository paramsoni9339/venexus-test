export const navLinks = [
    {
      label: "Home",
      href: "/",
      id: "home", // Added ID
      subLinks: []
    },
    {
      label: "About",
      href: "/about",
      id: "about", // Added ID
      subLinks: [
        { label: "Team", href: "/about/team", id: "about-team" },
        { label: "Impact", href: "/about/impact", id: "about-impact" }
      ]
    },
    {
      label: "Strategy",
      href: "#",
      id: "strategy", // Added ID
      subLinks: []
    },
    {
      label: "Career",
      href: "#",
      id: "career", // Added ID
      subLinks: []
    },
    {
      label: "Downloads",
      href: "#",
      id: "downloads", // Added ID
      subLinks: [
        { label: "Investment Policy Statement", href: "/downloads", id: "downloads-policy" },
        {
          label: "Report",
          href: "#",
          id: "report", // Added ID
          subLinks: [
            { label: "H2 2024", href: "/report/h2-2024", id: "report-h2-2024" },
            { label: "H1 2024", href: "/report/h1-2024", id: "report-h1-2024" },
            { label: "H2 2023", href: "/report/h2-2023", id: "report-h2-2023" },
            { label: "H1 2023", href: "/report/h1-2023", id: "report-h1-2023" },
            { label: "H2 2022", href: "/report/h2-2022", id: "report-h2-2022" }
          ]
        }
      ]
    },
    {
      label: "Contact",
      href: "#",
      id: "contact", // Added ID
      subLinks: []
    },
    {
      label: "Articles",
      href: "/articles",
      id: "articles", // Added ID
      subLinks: []
    },
    {
      label: "Insight",
      href: "#",
      id: "insight", // Added ID
      subLinks: []
    }
];
