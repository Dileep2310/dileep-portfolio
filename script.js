const certificates = [
  {
    title: "Google Generative AI Foundations & Antigravity Workshop",
    issuer: "SmartBridge & Google for Developers",
    date: "18–20 Aug 2026 · Issued 16 Sep 2026",
    id: "WS-GAI-2026-1913",
    category: "ai",
    file: "IMG_20260930_093022.jpg"
  },
  {
    title: "AI Data Analytics Internship Selection",
    issuer: "Internshala · InAmigos Foundation",
    date: "08 Aug 2026",
    id: "hd8kpoo33gp",
    category: "ai",
    file: "IMG_20260930_092727.jpg"
  },
  {
    title: "AI Design Challenges",
    issuer: "VOIS & Edunet Foundation",
    date: "25 Jul 2026",
    id: "VFLMS26_156628",
    category: "ai",
    file: "IMG_20260930_092641.jpg"
  },
  {
    title: "Introduction to AI Concepts",
    issuer: "Microsoft",
    date: "01 Mar 2026",
    id: "Microsoft Credential",
    category: "ai",
    file: "IMG_20260930_092555.jpg"
  },
  {
    title: "AI Tools & Claude Workshop",
    issuer: "be10X",
    date: "27 Dec 2026",
    id: "Verified Workshop",
    category: "ai",
    file: "Screenshot_20261227_160306.jpg"
  },
  {
    title: "Cyber Security Internship",
    issuer: "Thiranex",
    date: "06 Aug – 05 Sep 2026",
    id: "THX-AUG0626-030",
    category: "security",
    file: "IMG_20260930_092746.jpg"
  },
  {
    title: "Ethical Hacking 101: Beginners Guide",
    issuer: "Simplilearn SkillUp",
    date: "31 Oct 2025",
    id: "9290615",
    category: "security",
    file: "IMG_20260930_092534.jpg"
  },
  {
    title: "Introduction to Ethical Hacking",
    issuer: "Great Learning",
    date: "02 Mar 2026",
    id: "XHAHHNJT",
    category: "security",
    file: "IMG_20260930_092615.jpg"
  },
  {
    title: "INNOHACKS 2.0 · 24-Hour Hackathon",
    issuer: "SVCE Tirupati",
    date: "15–16 Oct 2026",
    id: "Participation Certificate",
    category: "hackathons",
    file: "IMG-20261016-WA0024.jpg"
  },
  {
    title: "INNOHACKS 2.0 · Tech Spark 2026",
    issuer: "SV College of Engineering, Tirupati",
    date: "16 Oct 2026",
    id: "Signed Copy",
    category: "hackathons",
    file: "IMG_20261231_063458_1.jpg"
  },
  {
    title: "HACK-2026 · 7-Hour Offline Hackathon",
    issuer: "Top Engineers India & BIMSR Bengaluru",
    date: "25 Sep 2026",
    id: "Offline Hackathon",
    category: "hackathons",
    file: "IMG_20261231_063448_1.jpg"
  },
  {
    title: "Python for Beginners",
    issuer: "Simplilearn SkillUp",
    date: "22 Jun 2026",
    id: "10377635",
    category: "development",
    file: "IMG_20260930_092629.jpg"
  },
  {
    title: "Data Structures & Algorithms for Beginners",
    issuer: "ScholarHat",
    date: "03 Aug 2026",
    id: "68LF030826",
    category: "development",
    file: "IMG_20260930_092653.jpg"
  },
  {
    title: "HTML Course for Beginners",
    issuer: "ScholarHat",
    date: "18 Aug 2026",
    id: "RBG7180826",
    category: "development",
    file: "IMG_20260930_092706.jpg"
  },
  {
    title: "B.Tech AI&DS · Academic Marksheet / Certificate",
    issuer: "Aditya College of Engineering (ACEM), Madanapalle",
    date: "2025–2029 · 2nd Year",
    id: "Academic Credential",
    category: "education",
    file: "btech-sem1.jpg"
  },
  {
    title: "Intermediate (MPC) Certificate",
    issuer: "Sri Chaitanya Jr MPC College, Tirupati",
    date: "08/2023 – 01/2025",
    id: "Academic Credential",
    category: "education",
    file: "inter-certificate.jpg"
  },
  {
    title: "10th / Secondary School Certificate",
    issuer: "Sri Govandha Raja Swamy TTD High School, Tirupati",
    date: "02/2019 – 01/2023",
    id: "Academic Credential",
    category: "education",
    file: "10th-certificate.jpg"
  }
];

const certificateGrid = document.getElementById("certificateGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const certificateDialog = document.getElementById("certificateDialog");
const dialogImage = document.getElementById("dialogImage");

function createCertificateCard(certificate, index) {
  const card = document.createElement("button");
  card.className = "certificate-card";
  card.type = "button";
  card.dataset.certificate = String(index);
  card.setAttribute("aria-label", `Preview ${certificate.title}`);

  const image = document.createElement("img");
  image.className = "certificate-thumb";
  image.src = `assets/certs/${certificate.file}`;
  image.alt = "";
  image.loading = "lazy";

  const info = document.createElement("span");
  info.className = "certificate-info";

  const issuer = document.createElement("span");
  issuer.className = "certificate-issuer";
  issuer.textContent = certificate.issuer;

  const title = document.createElement("span");
  title.className = "certificate-title";
  title.textContent = certificate.title;

  const meta = document.createElement("span");
  meta.className = "certificate-meta";
  meta.textContent = certificate.date;

  const id = document.createElement("span");
  id.className = "certificate-id";
  id.textContent = `ID: ${certificate.id}`;

  info.append(issuer, title, meta, id);
  card.append(image, info);
  return card;
}

function renderCertificates(category = "all") {
  const filteredCertificates = certificates
    .map((certificate, index) => ({ certificate, index }))
    .filter(({ certificate }) => category === "all" || certificate.category === category);

  certificateGrid.replaceChildren(
    ...filteredCertificates.map(({ certificate, index }) => createCertificateCard(certificate, index))
  );
}

function openCertificate(index) {
  const certificate = certificates[index];
  if (!certificate) return;

  document.getElementById("dialogTitle").textContent = certificate.title;
  document.getElementById("dialogIssuer").textContent = certificate.issuer;
  document.getElementById("dialogDate").textContent = certificate.date;
  document.getElementById("dialogId").textContent = certificate.id;
  dialogImage.src = `assets/certs/${certificate.file}`;
  dialogImage.alt = `${certificate.title} certificate`;
  certificateDialog.showModal();
}

document.querySelector(".filter-list").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  filterButtons.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle("is-active", active);
    filter.setAttribute("aria-pressed", String(active));
  });
  renderCertificates(button.dataset.filter);
});

certificateGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-certificate]");
  if (card) openCertificate(Number(card.dataset.certificate));
});

document.getElementById("dialogClose").addEventListener("click", () => certificateDialog.close());
certificateDialog.addEventListener("click", event => {
  if (event.target === certificateDialog) certificateDialog.close();
});
document.getElementById("currentYear").textContent = new Date().getFullYear();

renderCertificates();
