export interface MLProject {
  id: string;
  title: string;
  logo: string;
  logoColor: string;
  thumbnail: string | null;
  association?: string;
  advisor?: string;
  startDate: string;
  endDate: string;
  description: string;
  publication?: { venue: string; url: string };
  projectUrl?: string;
  paperUrl?: string;
  tags: string[];
}

export interface SDEProject {
  id: string;
  title: string;
  logo: string;
  images: string[];
  advisor: string;
  startDate: string;
  endDate: string;
  description: string;
  projectUrl: string;
  projectName?: string;
  tags: string[];
}

export interface OtherProject {
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
  github: string;
}

export const mlProjects: MLProject[] = [
  {
    id: "ectsum",
    title: "ECTSum: Bullet Point Summarization of Long Earnings Call Transcripts",
    logo: "/images/ml-projects/gs.png",
    logoColor: "#5b7fa8",
    thumbnail: "./images/ml-projects/gs_1.png",
    association: "Goldman Sachs",
    startDate: "Apr 2022",
    endDate: "Jul 2022",
    description:
      "Created the ECTSum dataset using Earnings Call Transcripts of publicly traded companies. Benchmarked with BigBird, SummaRuNNer, Longformer. Proposed FinBERT-T5 paraphraser with 13.3% ROUGE-2 gain and 8.5% fewer factual hallucinations.",
    publication: { venue: "EMNLP 2022 (Main Conference) - In association with Goldman Sachs", url: "https://arxiv.org/abs/2210.12467" },
    projectUrl: "https://github.com/rajdeep345/ECTSum",
    tags: ["Python", "PyTorch", "CUDA"],
  },
  {
    id: "vgl-gan",
    title: "VGL-GAN: Video Game Level Generator",
    logo: "/images/ml-projects/vgl.png",
    logoColor: "#b8605a",
    thumbnail: "./images/ml-projects/vgl_img1.png",
    advisor: "Prof. Adway Mitra, Centre of Excellence in AI, IIT Kharagpur",
    startDate: "Aug 2022",
    endDate: "Nov 2022",
    description:
      "Explored a GAN architecture for generating playable Super Mario game levels. Compared latent space search techniques to optimize GAN inputs.",
    projectUrl: "https://github.com/abhinav-bohra/VGL-GAN",
    paperUrl: "https://github.com/abhinav-bohra/VGL-GAN/blob/main/Docs/VGL%20GAN%20Paper.pdf",
    tags: ["Python", "Java", "Bash"],
  },
  {
    id: "coeusearch",
    title: "Neural File Search Engine",
    logo: "/images/ml-projects/nfs.png",
    logoColor: "#5b7fa8",
    thumbnail: "./images/ml-projects/nfs_1.png",
    advisor: "Prof. Palash Dey, Dept. of CSE, IIT Kharagpur",
    startDate: "Aug 2022",
    endDate: "Nov 2022",
    description:
      "Designed CoeuSearch, an NLP-based local file search engine using SBERT dual encoders and KeyBERT Topic Extraction. Three-fold search strategy with cache optimization reducing response time by 70%.",
    projectUrl: "https://github.com/abhinav-bohra/CoeuSearch",
    tags: ["Python", "PyTorch", "NLTK", "Django"],
  },
  {
    id: "mna-similarity",
    title: "Multilingual News Article Similarity",
    logo: "/images/ml-projects/mna.png",
    logoColor: "#4f8a86",
    thumbnail: "./images/ml-projects/mna_img1.png",
    advisor: "Prof. Pawan Goyal, Dept. of CSE, IIT Kharagpur",
    startDate: "Jan 2022",
    endDate: "Apr 2022",
    description:
      "Used mBERT and XLM for article similarity prediction. Sentence Transformer + cosine similarity approach. Ranked 19th on the SemEval 2022 Task 8 leaderboard with Pearson correlation 0.721.",
    projectUrl: "https://github.com/abhinav-bohra/Multilingual-News-Article-Similarity",
    tags: ["Python", "PyTorch", "CUDA"],
  },
  {
    id: "efl-acos",
    title: "Entailment as Few Shot Learner For ACOS Quad Extraction Task",
    logo: "/images/ml-projects/efl.png",
    logoColor: "#7472a8",
    thumbnail: "./images/ml-projects/efl_img1.png",
    advisor: "Prof. Pawan Goyal, Dept. of CSE, IIT Kharagpur",
    startDate: "Dec 2021",
    endDate: "Apr 2022",
    description:
      "Two novel approaches for the ACOS task: entailment-based category classification and paraphrase modeling paradigm. Reported new state-of-the-art results in both in-domain and cross-domain settings.",
    projectUrl: "https://github.com/abhinav-bohra/EFL-ACOS",
    tags: ["Python", "PyTorch", "PaddleNLP", "CUDA"],
  },
  {
    id: "acos-generative",
    title: "Investigating Generative Approaches For ACOS Quad Extraction Task",
    logo: "/images/ml-projects/acos.png",
    logoColor: "#a88445",
    thumbnail: "./images/ml-projects/acos_img1.png",
    advisor: "Prof. Pawan Goyal, Dept. of CSE, IIT Kharagpur",
    startDate: "Aug 2021",
    endDate: "Nov 2021",
    description:
      "Three generative methods for Aspect Category Opinion Sentiment (ACOS): two autoregressive and one non-autoregressive with bipartite matching loss. State-of-the-art results on benchmark dataset.",
    projectUrl: "https://github.com/abhinav-bohra/Generative-Techniques-For-ACOS",
    tags: ["Python", "PyTorch", "Fast-AI", "CUDA"],
  },
  {
    id: "emotion-multitask",
    title: "Multi-tasking Framework for Emotional Analysis",
    logo: "/images/ml-projects/emo.png",
    logoColor: "#a88445",
    thumbnail: "./images/ml-projects/emo_img1.png",
    advisor: "Prof. Pawan Goyal, Dept. of CSE, IIT Kharagpur",
    startDate: "Jan 2021",
    endDate: "Apr 2021",
    description:
      "Implementation of multi-task ensemble framework combining CNN, LSTM, GRU and hand-crafted features for emotion, sentiment, and intensity prediction. 5.2% accuracy increase and +0.33 Pearson correlation on emotion tasks.",
    projectUrl: "https://github.com/abhinav-bohra/Emotional-Analysis-Multitasking-Framework",
    tags: ["Python", "Keras", "TensorFlow"],
  },
  {
    id: "stock-sentiment",
    title: "Stock Price Movement Prediction using Sentiment Analysis",
    logo: "/images/ml-projects/spp.png",
    logoColor: "#5a8c6a",
    thumbnail: "./images/ml-projects/spp_img1.png",
    advisor: "Prof. Adway Mitra, Dept. of CSE, IIT Kharagpur",
    startDate: "Aug 2021",
    endDate: "Nov 2021",
    description:
      "BERT sentiment analysis on company tweets combined with LSTM stock price prediction using OHLCV features. Statistical correlation between social media sentiment and stock movement.",
    projectUrl: "https://github.com/abhinav-bohra/Stock-Price-Prediction-using-Sentiment-Analysis",
    tags: ["Python", "Keras", "Time Series", "Sequence Models"],
  },
];

export const sdeProjects: SDEProject[] = [
  {
    id: "have",
    title: "Social eCommerce WebApp",
    logo: "/images/sde-projects/have_logo.png",
    images: ["have_img3.png", "have_img2.png", "have_img1.png", "have_img4.png", "have_img5.png"],
    advisor: "Prof. Shamik Sural, Dept. of CSE, IIT Kharagpur",
    startDate: "Feb 2021",
    endDate: "Apr 2021",
    description:
      "Social eCommerce platform with 'Team Purchase' concept where bulk buying reduces per-unit cost. Users form groups to share reduced prices.",
    projectUrl: "https://github.com/abhinav-bohra/HAVE",
    projectName: "HAVE, Hybrid Automated Virtual Enterprise",
    tags: ["Python", "Python-Django", "MySQL", "HTML5", "CSS3"],
  },
  {
    id: "p2p-chat",
    title: "Peer-2-Peer Chat Application",
    logo: "/images/sde-projects/p2pchat_logo.png",
    images: ["p2pchat_img1.png"],
    advisor: "Prof. Sandip Chakraborty, Dept. of CSE, IIT Kharagpur",
    startDate: "Jan 2021",
    endDate: "Apr 2021",
    description:
      "P2P chat application with no central server. Uses TCP as transport protocol. Every instance runs a peer-chat server listening for connections.",
    projectUrl: "https://github.com/abhinav-bohra/Peer-2-Peer-Chat-Application",
    tags: ["C", "Bash"],
  },
  {
    id: "that",
    title: "THAT Hearing Assistance and Transcription",
    logo: "/images/sde-projects/that_logo.png",
    images: [
      "that_img5.png",
      "that_img1.png",
      "that_img2.png",
      "that_img4.png",
      "that_img3.png",
      "that_img6.png",
      "that_img7.png",
      "that_img8.png",
      "that_img9.png",
      "that_img10.png",
    ],
    advisor: "Prof. Manjira Sinha, Centre for Educational Technology, IIT Kharagpur",
    startDate: "Sep 2020",
    endDate: "Nov 2020",
    description:
      "Online learning platform for inclusive education. Provides live transcription/subtitles during classes and speech pace assistance for hearing-impaired users.",
    projectUrl: "https://github.com/abhinav-bohra/THAT",
    tags: ["Python", "Python-Flask", "JavaScript", "SQLite", "HTML5", "CSS"],
  },
  {
    id: "growfast",
    title: "GrowFast, Employee Management System",
    logo: "/images/sde-projects/gf_logo.png",
    images: ["gf_img1.png", "gf_img2.png", "gf_img3.png", "gf_img4.png", "gf_img5.png"],
    advisor: "Prof. Sudip Misra, Dept. of CSE, IIT Kharagpur",
    startDate: "Jan 2020",
    endDate: "Apr 2020",
    description:
      "Integrated management tool and Employee-HR portal for top-level management to handle HR activities and internal tasks.",
    projectUrl: "https://github.com/abhinav-bohra/GrowFast",
    tags: ["Java", "JavaFX", "MySQL"],
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: "PrivML",
    subtitle: "Implementation of privacy-preserving SVM with partial homomorphic encryption",
    image: "ppml.png",
    tags: ["Python", "Pandas", "NumPy"],
    github: "https://github.com/abhinav-bohra/Privacy-Preserving-ML",
  },
  {
    title: "Adversarial ML",
    subtitle: "Generating Adversarial Samples for Attacks on Image Classification Systems",
    image: "advml.png",
    tags: ["Python", "PyTorch", "OpenCV"],
    github: "https://github.com/abhinav-bohra/Adversarial-Machine-Learning",
  },
  {
    title: "Big Data Processing",
    subtitle: "Exploring and Implementing Scalable Data Processing Techniques",
    image: "bdp.png",
    tags: ["Python", "PySpark", "Scala"],
    github: "https://github.com/abhinav-bohra/Big-Data-Processing",
  },
  {
    title: "MLFA",
    subtitle: "Real-World Machine Learning: Programming Assignments for AI42001",
    image: "mlfa.png",
    tags: ["Python", "PyTorch", "CUDA"],
    github: "https://github.com/abhinav-bohra/MLFA",
  },
  {
    title: "Decision Trees",
    subtitle: "Implementation of Decision Trees using the ID3 algorithm without any off-the-shelf library",
    image: "dt.png",
    tags: ["Python", "Pandas", "NumPy"],
    github: "https://github.com/abhinav-bohra/DecisionTrees",
  },
  {
    title: "Naive Bayes",
    subtitle: "Implementation of Gaussian & Multinomial Bayes Classifier without any off-the-shelf library",
    image: "nb.png",
    tags: ["Python", "Pandas", "NumPy"],
    github: "https://github.com/abhinav-bohra/NaiveBayes",
  },
  {
    title: "G-audio Plugin",
    subtitle: "A plugin for automatic extraction of user's Google dashboard data",
    image: "gaudio.png",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/abhinav-bohra/G-audio-plugin",
  },
  {
    title: "PintOS",
    subtitle: "A simple operating system framework for the 80x86 architecture",
    image: "pintos.png",
    tags: ["C++", "Linux", "Shell"],
    github: "https://github.com/abhinav-bohra/PintOS",
  },
  {
    title: "tinyC Compiler",
    subtitle: "A compiler for a C-based programming language",
    image: "tinyC.png",
    tags: ["C", "Flex", "Bison"],
    github: "https://github.com/abhinav-bohra/tinyC-Compiler",
  },
  {
    title: "Command Line Interpreter",
    subtitle: "A rudimentary command-line interpreter running on Linux",
    image: "cmdline.png",
    tags: ["C++", "Linux", "Shell"],
    github: "https://github.com/abhinav-bohra/Rudimentary-command-line-interpreter",
  },
  {
    title: "Socket Programming",
    subtitle: "Networks Lab Assignments on Socket Programming",
    image: "socket.png",
    tags: ["C", "C++"],
    github: "https://github.com/abhinav-bohra/Socket-Programming",
  },
  {
    title: "Network Namespaces",
    subtitle: "Network Namespaces, Ethernet Bridge & Routes",
    image: "net-namespaces.jpg",
    tags: ["C++", "Linux", "Shell"],
    github: "https://github.com/abhinav-bohra/Network-Namespaces",
  },
  {
    title: "Producer Consumer System",
    subtitle: "A multiple producer-consumer system for creating prioritized jobs",
    image: "pcs.png",
    tags: ["C++", "Semaphores"],
    github: "https://github.com/abhinav-bohra/Producer-Consumer-System",
  },
  {
    title: "Graham Scan",
    subtitle: "Algorithm for finding the convex hull of a finite set of points in the plane in O(N*log(N))",
    image: "gscan.png",
    tags: ["C"],
    github: "https://github.com/abhinav-bohra/Graham-Scan-Algorithm",
  },
  {
    title: "Ford Fulkerson",
    subtitle: "A method for computing maximum flow in a network using the Edmonds-Karp algorithm",
    image: "ff.png",
    tags: ["C"],
    github: "https://github.com/abhinav-bohra/Ford-Fulkerson-Algorithm",
  },
  {
    title: "Packet Sniffer",
    subtitle: "Packet Sniffer & Packet Analyzer using Wireshark",
    image: "packet-sniffer.png",
    tags: ["Python", "Jupyter", "Wireshark"],
    github: "https://github.com/abhinav-bohra/Packet-Sniffer-and-Packet-Analyzer",
  },
];
