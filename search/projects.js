const projects = [
  {
    id: "cogniface",
    name: "CogniFace",
    intro: "A webcam prototype that connects familiar faces with stored memories.",
    skills: "CNN, ANN, GNN, face recognition, MTCNN, memory retrieval, computer vision, deep learning",
    categories: "ml",
    description:
      "MTCNN locates the face. A pretrained network converts it into a 512-dimensional vector, and a neural classifier matches it to one of 11 enrolled identities.",
    details:
      "The prototype looks up saved relationships and episodes for the matched person. A separate graph neural network studies relationships between people and events. The webcam demo has only been tested on a small local dataset.",
    url: "#cogniface",
  },
  {
    id: "engine",
    name: "Engine Optimization",
    intro: "Comparing biodiesel blends at the same engine load using cylinder pressure.",
    url: "engine/",
    action: "Explore the data",
    skills: "Regression, SHAP, physics-informed ML, biodiesel",
    categories: "ml",
    description:
      "The study compared diesel with three biodiesel blends at five loads. After excluding a faulty pressure trace, 19 operating conditions remained for analysis.",
    details:
      "A physics-informed model related pressure curves to engine work. Load explained more of the variation in work than blend percentage. Combustion timing was a clearer way to compare fuels at the same load.",
  },
  {
    name: "NICU Hypoxia Dashboard",
    url: "https://github.com/rishiprannav1/NICU_Hypoxia",
    skills: "Data visualization, Simulation, Health, Supabase, Gemini, AI",
    description:
      "The dashboard plots simulated vital signs every five seconds. The team used React and TypeScript for the interface, Supabase for storage and Gemini for experimental summaries.",
    categories: "health web ml",
    details:
      "The simulation illustrates how a monitoring interface might present a change in oxygen levels. It has no clinical validation.",
    id: "nicu",
    intro: "A dashboard for exploring changes in simulated neonatal vital signs.",
    action: "View source on GitHub",
  },
  {
    id: "ecg",
    name: "ECG Anomaly Detection",
    intro: "Testing how noise affects heartbeat classification on a Raspberry Pi 5.",
    skills: "Raspberry Pi 5, Random Forest, SVM, ECG, health, I²C, noise",
    categories: "ml health",
    description:
      "Our team compared Random Forest and support vector machine classifiers on recorded heartbeats from the MIT-BIH Arrhythmia Database. We examined how signal noise affected each class of heartbeat.",
    details:
      "The prototype uses a Raspberry Pi 5, a web dashboard and an LCD connected over I²C. It replays recorded ECG data from record 208 for a classroom demonstration. It does not monitor patients.",
    url: "#ecg",
  },
  {
    name: "Threshold Lab",
    url: "threshold/",
    skills: "Python, pandas, scikit-learn, JavaScript, ML",
    description:
      "Evaluate fraud detection with precision and recall on 1,000 insurance claims using machine learning.",
    categories: "ml web",
    details:
      "At a 50% cutoff, the model flagged 245 claims. Of those, 147 were labeled fraudulent. Each claim was scored by a model trained on the other four folds to keep evaluation data separate from preprocessing and training.",
    action: "Open live demo",
  },
  {
    name: "Search Lens",
    url: "search/",
    skills: "JavaScript, BM25, information retrieval",
    description: "Explore search ranking by comparing the weights of individual query terms.",
    categories: "web",
    details:
      "The browser builds an index over project names, descriptions and skills. The demo lets you adjust the weight of document length and inspect how rare terms affect the score.",
    action: "Open live demo",
    source: "https://github.com/rishiprannav1/rishiprannav.github.io/tree/main/search",
  },
  {
    name: "Insurance Fraud Detection",
    url: "https://github.com/rishiprannav1/insurance_fraud_detection/blob/main/model.py",
    skills: "Python, Flask, pandas, scikit-learn, ML",
    description:
      "Compare six machine learning classifiers for auto insurance fraud using cross-validation.",
    categories: "ml",
    details:
      "The training script compares logistic regression, random forest, decision tree, KNN, Naive Bayes and SVM. Threshold Lab builds on the same dataset with a separate evaluation pipeline focused on precision and recall.",
  },
  {
    name: "NurtureCare AI",
    url: "https://github.com/rishiprannav1/NurtureCare-AI",
    skills: "Python, pandas, Streamlit, health",
    description:
      "Summarize newborn care logs and set reminders using synthetic data in a hackathon prototype.",
    categories: "ml health",
    details:
      "A six-event synthetic log becomes a summary of two feeds, 2.5 hours of sleep and two diaper changes. Three tests cover summaries, reminders and the review flag. This hackathon demo uses rules and has no clinical validation.",
  },
  {
    name: "Guardian Link",
    url: "https://github.com/rishiprannav1/Guardian-Link",
    skills: "Telemetry, Charts, Simulation, Gemini, AI",
    description: "This vehicle simulator charts telemetry and generates a report after a mock impact. Its interface uses React and TypeScript.",
    categories: "web ml",
    details:
      "The simulation keeps a rolling history of 30 readings. Triggering a mock collision pauses the stream so the app can use the impact reading to generate a Gemini incident summary.",
  },
  {
    name: "Kaleidoscope",
    url: "https://github.com/rishiprannav1/Kaleidoscope",
    skills: "JavaScript, p5.js, HTML, canvas",
    description: "Create symmetrical art with mirrored brushstrokes and export a PNG.",
    categories: "web",
    details:
      "The canvas rotates and mirrors each stroke around a center point. Number keys change the symmetry, C clears the drawing and S exports a PNG.",
  },
];
if (typeof module !== "undefined") module.exports = projects;
