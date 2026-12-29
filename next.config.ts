import type { NextConfig } from "next";

// Addresses of the old WordPress site and where the same content is now. Old pages with no
// page of their own here (student life, news, two activity posts) go to the home page.
// Thai slugs are cut short exactly as WordPress cut them.
export const oldAddresses: [from: string, to: string][] = [
  ["/about-program", "/th#program"],
  ["/academic", "/th#courses"],
  ["/admission", "/th#admission"],
  ["/เปิดรับสมัครนิสิตปีการ", "/th#admission"],
  ["/student-work", "/th#work"],
  ["/category/student-work", "/th#work"],
  ["/student-life", "/th"],
  ["/category/student-life", "/th"],
  ["/category/news", "/th"],
  ["/กิจกรรมอบรมเชิงปฏิบัติ", "/th"],
  ["/ศึกษาดูงานโรงพยาบาลดิจ", "/th"],
  ["/นิสิต-digihealth-ได้รับคัดเลือกน-2", "/th/work/afsn-2026"],
  ["/นิสิต-digihealth-รุ่นที่-1-คว้า-3-รางว", "/th/work/siriraj-mit-hackathon"],
  ["/นิสิต-digihealth-ได้รับคัดเลือกน", "/th/work/ieee-embs-bhi-2026"],
  [
    "/ทีม-mamamate-นิสิต-digihealth-คว้ารางวัลช",
    "/th/work/mamamate-asia-pacific-hackathon",
  ],
  ["/ขอแสดงความยินดี-นิสิต-digihealth", "/th/work/ieee-healthcom-2026"],
  ["/home-english", "/en"],
  ["/en/home-english", "/en"],
  ["/en/studentlife", "/en"],
  ["/en/about", "/en#program"],
  ["/en/academics-2", "/en#courses"],
  ["/en/admission-2", "/en#admission"],
  ["/en/student-work-en", "/en#work"],
  ["/en/category/student-work-en", "/en#work"],
  [
    "/en/digihealth-student-selected-for-an-oral-presentation-at-afsn-2026",
    "/en/work/afsn-2026",
  ],
  [
    "/en/digihealth-students-selected-to-present-at-ieee-embs-bhi-2026",
    "/en/work/ieee-embs-bhi-2026",
  ],
  [
    "/en/congratulations-digihealth-student-selected-to-present-at-ieee-healthcom-2026",
    "/en/work/ieee-healthcom-2026",
  ],
];

// GitHub Pages serves files only. Its build is a static export under the repo's path: pictures are
// not resized, and the redirects below do not exist there (public/index.html opens the Thai site).
const staticExport: NextConfig = {
  output: "export",
  // Each page is a folder with an index.html. Without this, th.html sits beside the th/ folder and Pages serves the folder.
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { loader: "custom", loaderFile: "./image-loader.ts" },
};

const server: NextConfig = {
  async redirects() {
    return [
      // The old site is Thai-first, so the bare domain opens the Thai site.
      { source: "/", destination: "/th", permanent: false },
      ...oldAddresses.map(([source, destination]) => ({
        // Requests arrive percent-encoded, so a Thai address only matches in that form.
        source: encodeURI(source),
        destination,
        permanent: true,
      })),
    ];
  },
};

export default process.env.STATIC_EXPORT === "true" ? staticExport : server;
