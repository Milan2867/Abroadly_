// ==========================================
// IMAGE IMPORTS (Only existing files)
// ==========================================
import appointment_img from "./appointment_img.png";
import header_img from "./header_img.png";
import group_profiles from "./group_profiles.png";
import profile_pics from "./profile_pics.jpeg";
// import contact_image from "./contact_image.png"; // ❌ Missing
// import about_image from "./about_image.png"; // ❌ Missing
import logo from "./logo.svg";
import dropdown_icon from "./dropdown_icon.svg";
import menu_icon from "./menu_icon.svg";
import cross_icon from "./cross_icon.png";
import chats_icon from "./chats_icon.svg";
import verified_icon from "./verified_icon.svg";
import arrow_icon from "./arrow_icon.svg";
import info_icon from "./info_icon.svg";
import upload_icon from "./upload_icon.png";
import stripe_logo from "./stripe_logo.png";
import razorpay_logo from "./razorpay_logo.png";
// import doc1 from "./doc1.png"; // ❌ Missing (using havard as placeholder)
import havard from "./havard.png";
// import doc2 to doc15 - Missing files

// ==========================================
// COUNTRY FLAGS
// ==========================================
import UnitedStates from "./usa-circle-flag.svg";
import UnitedKingdom from "./uk-circle-flag.svg";
import Australia from "./australia-circle-flag.svg";
import Germany from "./germany-circle-flag.svg";
import Japan from "./japan-circle-flag.svg";
import Canada from "./canada-circle-flag.svg";

// ==========================================
// PLACEHOLDERS for missing images
// ==========================================
const contact_image = "https://via.placeholder.com/600x400?text=Contact+Us";
const about_image = "https://via.placeholder.com/600x400?text=About+Us";

// ==========================================
// EXPORT ASSETS
// ==========================================
export const assets = {
  appointment_img,
  header_img,
  group_profiles,
  logo,
  chats_icon,
  verified_icon,
  info_icon,
  profile_pics,
  arrow_icon,
  contact_image,
  about_image,
  menu_icon,
  cross_icon,
  dropdown_icon,
  upload_icon,
  stripe_logo,
  razorpay_logo,
};

// ==========================================
// COUNTRY/SPECIALITY DATA
// ==========================================
export const specialityData = [
  {
    speciality: "United States",
    image: UnitedStates,
  },
  {
    speciality: "United Kingdom",
    image: UnitedKingdom,
  },
  {
    speciality: "Germany",
    image: Germany,
  },
  {
    speciality: "Canada",
    image: Canada,
  },
  {
    speciality: "Australia",
    image: Australia,
  },
  {
    speciality: "Japan",
    image: Japan,
  },
];

// ==========================================
// UNIVERSITY DATA
// ==========================================
export const university = [
  {
    _id: "doc1",
    name: "Harvard University",
    image: havard,
    Location: "Cambridge, Massachusetts, USA",
    speciality: "USA",
    degree: "BSc, MSc, PhD",
    Known_For: "Business, Law, Medicine, Public Policy",
    about:
      "Harvard University is a world-renowned American institution known for academic excellence, leadership, and groundbreaking research.",
    fees: 1000,
    address: {
      line1: "Massachusetts Hall",
      line2: "Cambridge, MA 02138, USA",
    },
  },
  {
    _id: "doc2",
    name: "Stanford University",
    image: havard,
    Location: "Stanford, California, USA",
    speciality: "USA",
    degree: "BSc, MSc, PhD",
    Known_For: "Technology, Innovation, Entrepreneurship",
    about:
      "Stanford University is a leading U.S. institution recognized for innovation, research excellence, and strong industry collaboration.",
    fees: 950,
    address: {
      line1: "450 Serra Mall",
      line2: "Stanford, CA 94305, USA",
    },
  },
  {
    _id: "doc3",
    name: "Massachusetts Institute of Technology",
    image: havard,
    Location: "Cambridge, Massachusetts, USA",
    speciality: "USA",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, AI, Science, Technology",
    about:
      "MIT is a globally respected university focused on scientific discovery, engineering innovation, and technological advancement.",
    fees: 980,
    address: {
      line1: "77 Massachusetts Avenue",
      line2: "Cambridge, MA 02139, USA",
    },
  },
  {
    _id: "doc4",
    name: "University of California, Berkeley",
    image: havard,
    Location: "Berkeley, California, USA",
    speciality: "USA",
    degree: "BSc, MSc, PhD",
    Known_For: "Research, Engineering, Computer Science",
    about:
      "UC Berkeley is a top public research university in the USA, known for academic rigor, innovation, and social impact.",
    fees: 900,
    address: {
      line1: "200 California Hall",
      line2: "Berkeley, CA 94720, USA",
    },
  },
  {
    _id: "doc5",
    name: "University of Oxford",
    image: havard,
    Location: "Oxford, England, UK",
    speciality: "UK",
    degree: "BA, BSc, MSc, DPhil",
    Known_For: "Humanities, Science, Research",
    about:
      "The University of Oxford is one of the oldest and most prestigious universities in the world, known for academic excellence and research leadership.",
    fees: 950,
    address: {
      line1: "Wellington Square",
      line2: "Oxford OX1 2JD, UK",
    },
  },
  {
    _id: "doc6",
    name: "University of Cambridge",
    image: havard,
    Location: "Cambridge, England, UK",
    speciality: "UK",
    degree: "BA, BSc, MSc, PhD",
    Known_For: "Mathematics, Science, Engineering",
    about:
      "The University of Cambridge is a world-leading UK university recognized for groundbreaking research and academic excellence.",
    fees: 930,
    address: {
      line1: "The Old Schools",
      line2: "Cambridge CB2 1TN, UK",
    },
  },
  {
    _id: "doc7",
    name: "Imperial College London",
    image: havard,
    Location: "London, England, UK",
    speciality: "UK",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, Medicine, Science",
    about:
      "Imperial College London specializes in science, engineering, medicine, and business, with strong industry connections.",
    fees: 920,
    address: {
      line1: "Exhibition Road",
      line2: "London SW7 2AZ, UK",
    },
  },
  {
    _id: "doc8",
    name: "University College London",
    image: havard,
    Location: "London, England, UK",
    speciality: "UK",
    degree: "BA, BSc, MSc, PhD",
    Known_For: "Multidisciplinary Research, Innovation",
    about:
      "UCL is a leading UK university known for innovation, diversity, and a strong global research impact.",
    fees: 900,
    address: {
      line1: "Gower Street",
      line2: "London WC1E 6BT, UK",
    },
  },
  {
    _id: "doc9",
    name: "Technical University of Munich",
    image: havard,
    Location: "Munich, Germany",
    speciality: "Germany",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, Technology, Innovation",
    about:
      "TUM is a leading German university known for engineering and applied sciences.",
    fees: 300,
    address: {
      line1: "Arcisstraße 21",
      line2: "80333 Munich, Germany",
    },
  },
  {
    _id: "doc10",
    name: "Heidelberg University",
    image: havard,
    Location: "Heidelberg, Germany",
    speciality: "Germany",
    degree: "BA, MSc, PhD",
    Known_For: "Medicine, Life Sciences, Research",
    about:
      "Heidelberg University is Germany's oldest university with strong research output.",
    fees: 280,
    address: {
      line1: "Grabengasse 1",
      line2: "69117 Heidelberg, Germany",
    },
  },
  {
    _id: "doc11",
    name: "RWTH Aachen University",
    image: havard,
    Location: "Aachen, Germany",
    speciality: "Germany",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, Automotive, Research",
    about:
      "RWTH Aachen is known for technical education and industry collaboration.",
    fees: 260,
    address: {
      line1: "Templergraben 55",
      line2: "52062 Aachen, Germany",
    },
  },
  {
    _id: "doc12",
    name: "University of Freiburg",
    image: havard,
    Location: "Freiburg, Germany",
    speciality: "Germany",
    degree: "BA, MSc, PhD",
    Known_For: "Environmental Science, Medicine",
    about:
      "The University of Freiburg is known for sustainability studies and interdisciplinary research.",
    fees: 250,
    address: {
      line1: "Friedrichstraße 39",
      line2: "79098 Freiburg, Germany",
    },
  },
  {
    _id: "doc13",
    name: "University of Toronto",
    image: havard,
    Location: "Toronto, Ontario, Canada",
    speciality: "Canada",
    degree: "BSc, MSc, PhD",
    Known_For: "Research, Medicine, Engineering",
    about:
      "The University of Toronto is Canada's top-ranked university known for research and academic excellence.",
    fees: 750,
    address: {
      line1: "27 King's College Circle",
      line2: "Toronto, ON M5S 1A1, Canada",
    },
  },
  {
    _id: "doc14",
    name: "University of British Columbia",
    image: havard,
    Location: "Vancouver, British Columbia, Canada",
    speciality: "Canada",
    degree: "BSc, MSc, PhD",
    Known_For: "Sustainability, Research, Science",
    about:
      "UBC is a globally recognized university with strong programs in science and environmental studies.",
    fees: 720,
    address: {
      line1: "2329 West Mall",
      line2: "Vancouver, BC V6T 1Z4, Canada",
    },
  },
  {
    _id: "doc15",
    name: "McGill University",
    image: havard,
    Location: "Montreal, Quebec, Canada",
    speciality: "Canada",
    degree: "BA, MSc, PhD",
    Known_For: "Medicine, Law, Arts",
    about:
      "McGill University is known for its diverse academic culture and strong research background.",
    fees: 700,
    address: {
      line1: "845 Sherbrooke Street West",
      line2: "Montreal, QC H3A 0G4, Canada",
    },
  },
  {
    _id: "doc16",
    name: "University of Alberta",
    image: havard,
    Location: "Edmonton, Alberta, Canada",
    speciality: "Canada",
    degree: "BSc, MSc, PhD",
    Known_For: "Energy Research, Engineering",
    about:
      "The University of Alberta is a leading research university with strong industry collaboration.",
    fees: 680,
    address: {
      line1: "116 St & 85 Ave",
      line2: "Edmonton, AB T6G 2R3, Canada",
    },
  },
  {
    _id: "doc17",
    name: "University of Melbourne",
    image: havard,
    Location: "Melbourne, Victoria, Australia",
    speciality: "Australia",
    degree: "BSc, MSc, PhD",
    Known_For: "Research, Medicine, Arts",
    about:
      "The University of Melbourne is one of Australia's leading universities known for academic excellence and research.",
    fees: 780,
    address: {
      line1: "Parkville Campus",
      line2: "Melbourne VIC 3010, Australia",
    },
  },
  {
    _id: "doc18",
    name: "Australian National University",
    image: havard,
    Location: "Canberra, ACT, Australia",
    speciality: "Australia",
    degree: "BA, MSc, PhD",
    Known_For: "Public Policy, Research, Science",
    about:
      "ANU is a top-ranked Australian university with strong global research impact.",
    fees: 760,
    address: {
      line1: "Acton Campus",
      line2: "Canberra ACT 2601, Australia",
    },
  },
  {
    _id: "doc19",
    name: "University of Sydney",
    image: havard,
    Location: "Sydney, New South Wales, Australia",
    speciality: "Australia",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, Business, Medicine",
    about:
      "The University of Sydney is Australia's oldest university with a strong academic heritage.",
    fees: 770,
    address: {
      line1: "Camperdown Campus",
      line2: "Sydney NSW 2006, Australia",
    },
  },
  {
    _id: "doc20",
    name: "Monash University",
    image: havard,
    Location: "Melbourne, Victoria, Australia",
    speciality: "Australia",
    degree: "BSc, MSc, PhD",
    Known_For: "Pharmacy, Engineering, Research",
    about:
      "Monash University is known for innovation, global engagement, and strong industry ties.",
    fees: 740,
    address: {
      line1: "Wellington Road",
      line2: "Clayton VIC 3800, Australia",
    },
  },
  {
    _id: "doc21",
    name: "University of Tokyo",
    image: havard,
    Location: "Tokyo, Japan",
    speciality: "Japan",
    degree: "BSc, MSc, PhD",
    Known_For: "Engineering, Science, Research",
    about:
      "The University of Tokyo is Japan's top university, known for advanced research and academic excellence.",
    fees: 650,
    address: {
      line1: "Hongo Campus",
      line2: "Bunkyo City, Tokyo 113-8654, Japan",
    },
  },
  {
    _id: "doc22",
    name: "Kyoto University",
    image: havard,
    Location: "Kyoto, Japan",
    speciality: "Japan",
    degree: "BSc, MSc, PhD",
    Known_For: "Natural Sciences, Engineering, Humanities",
    about:
      "Kyoto University is a prestigious Japanese institution with a strong tradition of research and innovation.",
    fees: 640,
    address: {
      line1: "Yoshida Campus",
      line2: "Sakyo Ward, Kyoto 606-8501, Japan",
    },
  },
  {
    _id: "doc23",
    name: "Osaka University",
    image: havard,
    Location: "Osaka, Japan",
    speciality: "Japan",
    degree: "BSc, MSc, PhD",
    Known_For: "Medicine, Engineering, Technology",
    about:
      "Osaka University is recognized for cutting-edge research and interdisciplinary education.",
    fees: 630,
    address: {
      line1: "Suita Campus",
      line2: "Suita, Osaka 565-0871, Japan",
    },
  },
  {
    _id: "doc24",
    name: "Tohoku University",
    image: havard,
    Location: "Sendai, Miyagi, Japan",
    speciality: "Japan",
    degree: "BSc, MSc, PhD",
    Known_For: "Materials Science, Engineering, Research",
    about:
      "Tohoku University is known for its research-driven approach and global academic reputation.",
    fees: 620,
    address: {
      line1: "Katahira Campus",
      line2: "Aoba Ward, Sendai 980-8577, Japan",
    },
  },
];