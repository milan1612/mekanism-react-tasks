import "./App.css";
import Accordian from "./Component/Accordian";

const data = [
  {
    faqid: "esim-what",
    faqtitle: "What is an eSIM?",
    faqcontent:
      "An eSIM (embedded SIM) is a digital SIM card built directly into your device. It allows you to activate cellular plans digitally without needing a physical SIM card.",
  },
  {
    faqid: "esim-benefits",
    faqtitle: "What are the advantages of using an eSIM?",
    faqcontent:
      "eSIMs offer several benefits: easy switching between carriers, no physical SIM card needed, ability to store multiple profiles, and environmentally friendly.",
  },
  {
    faqid: "esim-devices",
    faqtitle: "Which devices support eSIM?",
    faqcontent:
      "Many modern smartphones support eSIM, including recent iPhone models (iPhone XS and newer), Google Pixel phones, Samsung Galaxy devices, and select iPads.",
  },
  {
    faqid: "esim-activation",
    faqtitle: "How do I activate an eSIM?",
    faqcontent:
      "To activate an eSIM, you typically scan a QR code provided by your carrier or enter the activation details manually in your device settings.",
  },
  {
    faqid: "esim-dual",
    faqtitle: "Can I use both eSIM and physical SIM simultaneously?",
    faqcontent:
      "Yes, most eSIM-compatible devices support Dual SIM functionality, allowing you to use both an eSIM and a physical SIM card at the same time.",
  },
];

const dummyData = {
  heading: "Esim FAQ",
  faq1id: "esim-what",
  faq1title: "What is an eSIM?",
  faq1content:
    "An eSIM (embedded SIM) is a digital SIM card built directly into your device. It allows you to activate cellular plans digitally without needing a physical SIM card.",

  faq2id: "esim-devices",
  faq2title: "Which devices support eSIM?",
  faq2content:
    "Many modern smartphones support eSIM, including recent iPhone models (iPhone XS and newer), Google Pixel phones, Samsung Galaxy devices, and select iPads.",

  faq3id: "esim-dual",
  faq3title: "Can I use both eSIM and physical SIM simultaneously?",
  faq3content:
    "Yes, most eSIM-compatible devices support Dual SIM functionality, allowing you to use both an eSIM and a physical SIM card at the same time.",

  faq4id: "esim-activation",
  faq4title: "How do I activate an eSIM?",
  faq4content:
    "To activate an eSIM, you typically scan a QR code provided by your carrier or enter the activation details manually in your device settings.",

  faq5id: "esim-benefits",
  faq5title: "What are the advantages of using an eSIM?",
  faq5content:
    "eSIMs offer several benefits: easy switching between carriers, no physical SIM card needed, ability to store multiple profiles, and environmentally friendly.",
};

function App() {
  return (
    <div
      style={{
        backgroundColor: "#000",
        padding: "9% 20%",
        height: "100vh",
        opacity: 0.9,
      }}
    >
      <div style={{ color: "white" }}>
        <h2 style={{ textAlign: "center", margin: 0 }}>{dummyData?.heading}</h2>

        <div>
          <Accordian data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
