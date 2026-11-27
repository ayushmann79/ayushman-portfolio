export const identity = { name: 'Ayushman Raj', email: 'ayushman4937@gmail.com', github: 'https://github.com/ayushmann79/', linkedin: 'https://www.linkedin.com/in/ayushman-raj917/', x: 'https://x.com/Ayushcrypt79', location: 'Mumbai, India' };
export const nav = ['Home','About','Experience','Skills','Projects','Education','Certifications','Contact'] as const;
export const about = [
 {icon:'cloud', title:'DevOps & Platform Engineering', description:'Exploring reliable delivery, Linux infrastructure, containerization, CI/CD automation, cloud operations and Kubernetes orchestration.'},
 {icon:'code', title:'Software Engineering', description:'Building applications, backend services, command-line tools, and practical programming projects.'},
 {icon:'shield', title:'Cybersecurity', description:'Exploring network and web application security, Linux security, threat detection, and monitoring.'},
 {icon:'cube', title:'Blockchain & Web3', description:'Learning and building with Solidity, Ethereum, EVM-based systems, smart contracts, and decentralized applications.'}
];
export const skills = [
 {icon:'cloud',title:'DevOps & platform engineering',items:['Docker','Docker Compose','Git','GitHub','GitHub Actions','CI/CD Fundamentals','AWS Fundamentals','Kubernetes (learning)','Terraform (learning)','Infrastructure as Code (learning)','Cloud Monitoring Fundamentals']},
 {icon:'code',title:'Programming languages',items:['Python','Java','JavaScript','TypeScript','Solidity','SQL','Bash','C','C++']},
 {icon:'layout',title:'Frontend development',items:['HTML5','CSS3','JavaScript','TypeScript','React','Next.js','Tailwind CSS','Vite']},
 {icon:'database',title:'Backend development',items:['Python','Flask','FastAPI','REST APIs','JSON','DuckDB']},
 {icon:'terminal',title:'Linux & operating systems',items:['Linux','Ubuntu','Kali Linux','Bash Scripting','Linux Process Monitoring','/proc Filesystem','systemd','journalctl','Linux Networking','System Troubleshooting']},
 {icon:'shield',title:'Cybersecurity',items:['OWASP Top 10','Web Application Security','API Security Testing','Network Security Fundamentals','Vulnerability Assessment','Security Monitoring','SIEM Fundamentals','Incident Response Fundamentals']},
 {icon:'search',title:'Security tools',items:['Burp Suite','Nmap','Wireshark','Metasploit','WPScan','Gobuster','Hydra','Scapy']},
 {icon:'cube',title:'Blockchain & Web3',items:['Solidity','Ethereum','EVM','Smart Contracts','ERC-20','Foundry','Forge','Anvil','Remix IDE','OpenZeppelin','Decentralized Applications']},
 {icon:'lock',title:'Smart contract security',items:['Slither','Mythril','Aderyn','Crytic','Reentrancy Analysis','Access Control Review','Smart Contract Testing']},
 {icon:'check',title:'Testing & development tools',items:['pytest','Git','GitHub','Visual Studio Code','Linux Terminal','Postman']}
];
export const skillSlides = [
 ['Linux','Docker','Kubernetes','GitHub Actions','Bash','Terraform','AWS','Docker Compose'],
 ['Python','Java','Git','FastAPI','Flask','Wireshark','Solidity','Foundry','pytest']
];

export type ProjectKind = 'linux'|'siem'|'soc'|'network'|'dex'|'piper'|'api'|'playground'|'toolkit';
export interface Project {kind:ProjectKind;title:string;category:string;description:string;features:string[];stack:string[];repo:string;note?:string}
export const projects:Project[] = [
 {kind:'linux',title:'Linux Sysmon',category:'DevOps / Linux / Observability',description:'A Linux system monitoring and health-check toolkit focused on system visibility, resource monitoring, and operational checks.',features:['CPU, memory and process monitoring','Network interface statistics','Filesystem capacity and inode checks','systemd service health checks','Journal and log inspection','Text and JSON reports; shell-based health checks'],stack:['Linux','Bash','Python','Shell scripting','/proc'],repo:'linux-sysmon'},
 {kind:'piper',title:'PiperZip',category:'DevOps / Java / CI/CD',description:'A Java command-line compression tool using established GZIP and ZIP formats, with streaming I/O, integrity checks and automated build workflows.',features:['GZIP compression and ZIP archiving','Streaming file I/O and JSON output','SHA-256 integrity verification','Safe archive extraction','Maven build and GitHub Actions workflows'],stack:['Java 21','Maven','GitHub Actions','CLI','SHA-256'],repo:'PiperZip',note:'README describes a snapshot release; workflow outcomes and benchmarks are not independently verified.'},
 {kind:'api',title:'Task Manager API',category:'DevOps / CI/CD / Backend',description:'A small Flask REST API demonstrating automated testing and continuous integration for task management.',features:['Task retrieval and creation','Input validation','pytest API tests','GitHub Actions runs on pushes and pull requests'],stack:['Python','Flask','pytest','GitHub Actions','YAML'],repo:'task-manager-api'},
 {kind:'siem',title:'SentinelSIEM',category:'Cybersecurity / SIEM / Backend',description:'A SIEM-style security event analysis project designed to ingest, normalize, search and correlate security events and generate alerts.',features:['FastAPI backend and DuckDB storage','Event ingestion and normalization','Search and event correlation','Alert generation and JWT authentication','Docker support','Automated tests documented in the repository'],stack:['Python','FastAPI','DuckDB','REST APIs','JWT','Docker','pytest'],repo:'sentinel-siem'},
 {kind:'soc',title:'SOC Home Lab',category:'Cybersecurity / SOC / Detection engineering',description:'A personal security operations learning environment focused on detection engineering, security monitoring, Sigma rules and workflow automation.',features:['Detection-as-code and Sigma rules','GitHub Actions rule validation','Security monitoring workflows','Threat detection documentation','Investigation and response concepts'],stack:['Linux','Python','Sigma','GitHub Actions','Security monitoring'],repo:'soc-home-lab',note:'Repository documents lab architecture, rules and workflows. Exercises and operational results are not independently verified.'},
 {kind:'network',title:'Network Traffic Analyzer',category:'Networking / Python / Security',description:'A Python-based network traffic analysis project focused on packet-level inspection and understanding network activity.',features:['Packet capture and inspection concepts','Protocol analysis','Traffic statistics and visualization'],stack:['Python','Scapy','Network analysis'],repo:'Network-Traffic-Analyzer',note:'The README lists multiple alternative libraries; this preview does not claim a verified runtime stack.'},
 {kind:'dex',title:'Uniswap DEX',category:'Blockchain / DeFi / Smart contracts',description:'A decentralized exchange project exploring automated market maker functionality and token swaps using Solidity smart contracts.',features:['ERC-20 token interactions','Automated market maker concepts','Liquidity pool fundamentals','Decentralized token exchange'],stack:['Solidity','Ethereum','Foundry','Forge','ERC-20'],repo:'Uniswap-DEX',note:'Smart contract prototype; no mainnet deployment claimed.'},
 {kind:'toolkit',title:'Solidity Security Toolkit',category:'DevSecOps / Solidity / Testing',description:'A library of reusable Solidity security primitives with documented unit, fuzz and invariant test suites.',features:['Access control and ownership','Pausability and reentrancy protection','Rate limiting and timelocks','Foundry testing and CI configuration'],stack:['Solidity','Foundry','GitHub Actions','Slither'],repo:'solidity-security-toolkit',note:'Repository-documented scope; no independent audit or test result claimed.'},
 {kind:'playground',title:'Smart Contract Vulnerability Playground',category:'Security / Foundry / Learning lab',description:'A hands-on learning lab illustrating classic smart contract vulnerability classes and their mitigations.',features:['Vulnerable and corrected contract examples','Ten documented vulnerability classes','Foundry test scenarios','Security review concepts'],stack:['Solidity','Foundry','Forge'],repo:'smart-contract-vuln-playground',note:'Educational lab, not a professional audit engagement.'}
];
export const experience = [
 {company:'CoinDCX',mark:'C',role:'Web3 Technical Writer',period:'Oct 2025 — Sep 2026',type:'Technical writing',description:'Worked on technical Web3 content covering blockchain technologies, decentralized applications, and concepts within the cryptocurrency ecosystem.',topics:['Blockchain education','Web3 technical content','Ethereum concepts','Smart contract & DeFi fundamentals','Technical communication']},
 {company:'PwC',mark:'P',role:'Cyber Risk & Regulatory Apprentice',period:'Feb 2025 — Aug 2025',type:'Apprenticeship',description:'Developed exposure to cybersecurity, cyber risk, regulatory concepts, and security fundamentals through an apprenticeship program.',topics:['Cyber risk & regulatory','Risk assessment fundamentals','Cybersecurity concepts','OWASP security fundamentals','Security awareness','Regulatory & risk management concepts']}
];
export const certifications = [
 {title:'Cyber Threat Management',issuer:'Cisco Networking Academy',type:'Certificate · July 9, 2024',mark:'C'},
 {title:'Google Cybersecurity Professional Certificate',issuer:'Google',type:'Certificate',mark:'G'},
 {title:'Ubuntu Linux Professional Certificate',issuer:'Ubuntu',type:'Certificate',mark:'U'},
 {title:'Networking Troubleshooting',issuer:'Cisco Networking Academy',type:'Certificate',mark:'C'},
 {title:'Palo Alto Networks Cybersecurity Foundation',issuer:'Palo Alto Networks',type:'Certificate',mark:'P'},
 {title:'AWS Cloud Practitioner Essentials',issuer:'Amazon Web Services',type:'Course completion',mark:'A'}
] as {title:string;issuer:string;type:string;mark:string;url?:string}[];
export const interests = ['Platform engineering','Kubernetes orchestration','Infrastructure as Code','GitOps & observability','DevSecOps','Open-source software','Linux systems engineering','Cloud infrastructure','DevOps & CI/CD','Blockchain security','Ethereum development','Smart contract auditing','Network security','AI-assisted development'];
