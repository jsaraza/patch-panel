// Edit portfolio content here. Valid status values are Done, In progress and Planned.
const LAB = {
  profile: {
    name: "Jaime Saraza", preferredName: "Jim Saraza",
    pitch: "I built a Windows domain, documented 10 help desk tickets and provisioned a new hire in Microsoft 365. In my security lab, I installed a pfSense gateway for that network.",
    availability: "Looking for an 8-month IT or security co-op starting January 2027.",
    github: "https://github.com/jsaraza", resume: "assets/jaime-saraza-resume.pdf",
    linkedIn: "https://www.linkedin.com/in/jaime-saraza000/", email: "jms40@sfu.ca", photo: "",
    about: [
      "I go by Jim. I study Computing Science at Simon Fraser University and work in commission sales and part-time café service.",
      "At my first blue-team CTF, SANS × RBC Cyber Quest, I followed TCP and UDP streams in Wireshark and exported files from packet captures. I placed in the Top 50 and was invited to the awards reception.",
      "For a client’s Java and Spring Boot application, I built the database schema, helped implement REST endpoints and wrote unit tests."
    ]
  },
  facts: [
    ["3 → 10", "Lockout threshold under change control", "file"],
    ["10", "Documented tickets", "file"],
    ["Top 50", "Sans X RBC Cyber Quest CTF", "flag"]
  ],
  projects: [
    {
      id: "ad", code: "P01", title: "Active Directory Help Desk Lab", status: "Done",
      indexTitle: "Active Directory lab",
      repo: "https://github.com/jsaraza/ad-help-desk-labs",
      diagram: {
        title: "The isolated domain",
        scope: "As built",
        labels: [[95, 206, "AD-DC01"], [240, 212, "adlab-net"], [379, 206, "AD-CL01"]],
        description: "Inside VirtualBox, the Windows 10 client (.20) uses the Windows Server domain controller (.10) for DNS on adlab.local. Both have static addresses on 192.168.10.0/24."
      },
      indexSummary: "Documented 10 tickets, from onboarding to access revocation.",
      evidence: [
        { image: "assets/evidence-ad-tree.webp", width: 833, height: 316, title: "Account offboarding",
          caption: "Active Directory Users and Computers shows a lab account in the Disabled Users OU, marked as retained for audit.",
          source: "https://github.com/jsaraza/ad-help-desk-labs/blob/5afc690dd8355eee9d4e05ee28fcc5fbfacc4559/Screenshots/ticket-005-terminated-user-in-disabled-ou.png", sourceLabel: "Original screenshot" },
        { image: "assets/evidence-ad-access.webp", width: 523, height: 196, title: "SalesShare permission check",
          caption: "Windows denies a lab user outside the Sales group access to the restricted share.",
          source: "https://github.com/jsaraza/ad-help-desk-labs/blob/5afc690dd8355eee9d4e05ee28fcc5fbfacc4559/Screenshots/ticket-009-salesshare-access-denied-mlee.png", sourceLabel: "Original screenshot" }
      ],
      summary: "I built a small company network inside my laptop and worked through the everyday tickets a help desk handles.",
      sections: [
        ["Inside the laptop", [
          "Two VirtualBox VMs share an isolated internal network, adlab-net. AD-DC01 runs Windows Server 2022 at 192.168.10.10 and controls the adlab.local domain. AD-CL01 is a Windows 10 Pro client at 192.168.10.20. Both have static IPs."]],
        ["Why the client couldn’t join", [
          "Default NAT had given both machines 10.0.2.15 in separate networks. I moved them onto the same internal network and fixed an APIPA addressing issue.",
          "The client still couldn’t join the domain. Its DNS address was 198.168.10.10. Correcting the first octet to point at 192.168.10.10 fixed the domain join."]],
        ["Accounts and everyday support", [
          "I built Departments with IT, HR and Sales OUs, plus Workstations and Disabled Users. The directory contains seven user accounts across six OUs and three security groups.",
          "My 10 documented tickets cover password resets, lockouts, suspension and reinstatement, termination, a department transfer, onboarding and a verification sweep."]],
        ["File access and policy", [
          "I restricted SalesShare with SMB share and NTFS permissions and diagnosed System error 53 versus error 5.",
          "I scoped a Group Policy drive mapping to the Sales OU and used gpresult to diagnose a malformed UNC path. The repository includes the README, ticket log, architecture diagram and skills checklist."]]
      ],
      skills: ["Windows Server 2022","Windows 10","Active Directory","ADUC","Group Policy","GPMC","DNS","Static IPv4 addressing","SMB","NTFS permissions","Security groups","Onboarding and offboarding","gpresult","VirtualBox","Ticket documentation"]
    },
    {
      id: "tickets", code: "P02", title: "IT Support Ticket Portfolio", status: "In progress", note: "Partly complete · paused",
      indexTitle: "Support tickets", indexNote: "Paused",
      repo: "https://github.com/jsaraza/it-support-ticket-portfolio",
      diagram: {
        title: "From ticket to handoff",
        scope: "Documented workflow",
        labels: [[72, 190, "Ticket intake"], [228, 190, "Priority & SLA"], [398, 190, "Escalation"]],
        description: "I defined P1–P4 service levels and mapped nine issue types to escalation paths across Tiers 1–3."
      },
      indexSummary: "Raised the domain lockout threshold from 3 to 10 under CR-001.",
      evidence: [
        { image: "assets/evidence-threshold-before.webp", width: 557, height: 213, title: "Before CR-001",
          caption: "The client reports a domain lockout threshold of 3 attempts and a 30-minute lockout duration.",
          source: "https://github.com/jsaraza/it-support-ticket-portfolio/blob/3c94f21e019517fb3bbc25fe5f6692a5da90b0d6/screenshots/a2/cr-001-before-net-accounts.png", sourceLabel: "Original screenshot" },
        { image: "assets/evidence-threshold-after.webp", width: 560, height: 194, title: "After CR-001",
          caption: "The same domain policy check returns 10 attempts. The duration and observation window are still 30 minutes.",
          source: "https://github.com/jsaraza/it-support-ticket-portfolio/blob/3c94f21e019517fb3bbc25fe5f6692a5da90b0d6/screenshots/a2/cr-001-after-net-accounts.png", sourceLabel: "Original screenshot" }
      ],
      summary: "I audited the lab assets, defined support priorities and changed the domain lockout threshold through a documented change request.",
      sections: [
        ["New-hire support", ["I used gpresult to see why a new hire’s drive mapping was missing. I moved the account into the Sales OU, corrected group membership and verified write access after a fresh sign-in.",
          "I provisioned a cloud-only new hire in Microsoft 365 and Entra ID, assigned a licence, set up MFA and checked mailbox and SharePoint access."]],
        ["Asset audit and change control", ["I audited three assets and recorded three risks, including an unpatched domain controller.",
          "Under CR-001 I raised the lockout threshold from three attempts to ten. Four failed attempts left the test account unlocked."]],
        ["Triage and escalation", ["I defined P1–P4 SLA targets and an escalation matrix for nine issue types across Tiers 1–3. I paused the portfolio partway through to work on the security lab."]]
      ],
      skills: ["Group Policy","gpresult","Microsoft 365","Entra ID","MFA","Onboarding and offboarding","Account lockout policy","Asset management","Change management","Service levels","Escalation"]
    },
    {
      id: "soc", code: "P03a", title: "Mini-SOC Home Lab", status: "In progress", note: "Main current project",
      indexTitle: "Mini-SOC home lab",
      repo: "https://github.com/jsaraza/mini-soc-home-lab",
      indexSummary: "Installed the pfSense gateway and verified client internet access and DNS.",
      evidence: [
        { image: "assets/evidence-firewall.webp", width: 704, height: 67, title: "Gateway LAN configured",
          caption: "The pfSense console confirms the lab LAN address was set to 192.168.10.1/24.",
          source: "https://github.com/jsaraza/mini-soc-home-lab/blob/4476268b96f0bf656f2d8980ca4caca13e909c2e/docs/change-requests/CR-003-pfsense-gateway.md", sourceLabel: "Gateway change request" }
      ],
      summary: "I installed pfSense as the gateway for my Active Directory lab and verified internet access and DNS from the client.",
      sections: [],
      skills: ["pfSense","DNS","VirtualBox","Change management"]
    },
    {
      id: "grc", code: "P03b", title: "GRC iteration", status: "Planned",
      indexTitle: "GRC review",
      diagram: {
        title: "Mapping controls to evidence",
        labels: [[76, 193, "Lab evidence"], [229, 193, "CIS controls"], [393, 193, "Risk register"]],
        description: "I will map the lab evidence and gaps against CIS Controls v8 IG1, then use likelihood and impact to assess risk."
      },
      summary: "I will use the same lab to show which controls are in place, where the gaps are and how I handle risk.",
      sections: [["Planned governance work", [
        "Build a CIS Controls v8 IG1 matrix with evidence and gaps. Create a risk register with a likelihood × impact heat map.",
        "Carry out a quarterly access review, with the goal of remediating one real finding through change control.",
        "Compare the lab with the Microsoft Security Baseline for Windows Server 2022 and measure before and after hardening using Policy Analyzer.",
        "Map controls to OSFI Guideline B-13. Check assets against the CISA Known Exploited Vulnerabilities catalog and vendor security advisories.",
        "Write one-page policies for passwords, patching, logging and incident response, plus a two-page summary report."]]],
      skills: ["CIS Controls","Risk management","Change management","Group Policy","Access review","OSFI B-13"]
    },
    {
      id: "lambda", code: "P04", title: "Python Alerting with AWS Lambda", status: "Planned",
      indexTitle: "Lambda alerting",
      diagram: {
        title: "How an alert reaches an analyst",
        labels: [[77, 181, "Security alert"], [234, 191, "AWS Lambda"], [393, 181, "Analyst"]],
        description: "The planned Python function will use a language model to summarise an alert and suggest next steps before sending it to an analyst."
      },
      summary: "I will add context to security alerts and send them where an analyst will see them.",
      sections: [["Planned scope", ["I will run Python alerting in AWS Lambda and use an LLM to summarise what happened and suggest next steps."]]],
      skills: ["Python","AWS Lambda","Serverless","Alert enrichment","Automation"]
    },
    {
      id: "cloudtrail", code: "P05", title: "AWS CloudTrail IAM Detections", status: "Planned",
      indexTitle: "CloudTrail detections",
      diagram: {
        title: "Tracing a cloud identity change",
        labels: [[78, 53, "New access key"], [78, 202, "IAM changes"], [234, 191, "CloudTrail"], [391, 191, "Detections"]],
        description: "CloudTrail records IAM activity. I will use those events to detect access-key creation and possible privilege escalation."
      },
      summary: "I will look for suspicious identity activity in a cloud account, including new access keys and changes in permissions.",
      sections: [["Planned scope", ["I will build detections on AWS CloudTrail logs focused on identity and access management (IAM) activity."]]],
      skills: ["AWS","CloudTrail","IAM","Cloud detection"]
    },
    {
      id: "hardware", code: "HW", title: "Arduino & ESP32 security projects", status: "Planned",
      indexTitle: "Arduino & ESP32",
      diagram: {
        title: "From the room to the SIEM",
        labels: [[82, 39, "Door / motion"], [79, 213, "Temperature"], [233, 190, "ESP32"], [395, 47, "Splunk"], [395, 192, "Alert light"]],
        description: "I will send door, motion and temperature readings from ESP32 sensors to Splunk. When a Splunk alert fires, the desk light will turn red."
      },
      summary: "I will connect small electronics to my SIEM so I can investigate events from the physical world.",
      sections: [
        ["BadUSB detection · planned simulation", ["On my own lab client only, I will simulate keyboard input with an Arduino Pro Micro and a harmless command. I will look for device event 6416 with Plug and Play auditing, correlate it with PowerShell logs, write a Splunk detection and use Group Policy to restrict unknown USB devices. ATT&CK T1200, Hardware Additions."]],
        ["Physical access logging", ["I will send ESP32 door (reed switch) and motion (PIR) events to Splunk and correlate them with logins. A door opening at 2 AM followed by a DC01 login two minutes later is an example of a planned correlation."]],
        ["Temperature monitoring", ["I will feed ESP32 and BME280 temperature readings to Splunk and alert on overheating. This is an environmental availability control relevant to the CIA triad, Security+ and SOC 2."]],
        ["Desk alert light", ["I will connect an LED strip to an ESP32 and turn it red when a Splunk alert fires."]]
      ],
      skills: ["Arduino / C++","ESP32","ESPHome","Sensors","Splunk HTTP Event Collector","Physical security","Group Policy"]
    },
    {
      id: "pi", code: "PI", title: "Raspberry Pi projects", status: "Planned",
      indexTitle: "Raspberry Pi projects",
      diagram: {
        title: "Four Raspberry Pi builds",
        labels: [[70, 34, "Pi-hole"], [74, 214, "OpenCanary"], [238, 188, "Raspberry Pi"], [407, 33, "TV dashboard"], [399, 213, "Speaker"]],
        description: "Pi-hole DNS logs and OpenCanary alerts will go to Splunk. The TV dashboard and speaker rebuild are two separate planned projects."
      },
      summary: "I will use small computers for network visibility, a home dashboard and a rebuilt smart speaker.",
      sections: [
        ["Pi-hole", ["I will block ads and trackers across the network and forward the DNS logs to Splunk."]],
        ["OpenCanary honeypot", ["I will set up a decoy server, forward alerts about local network probes to Splunk and write a detection for them."]],
        ["TV dashboard", ["I will use a Raspberry Pi and an old TV for a custom animated, lo-fi night-city dashboard with family updates."]],
        ["Smart speaker rebuild", ["I will replace the internals of a Google Home Mini with a Raspberry Pi Zero 2 W connected to Claude."]]
      ],
      skills: ["Raspberry Pi","Linux","DNS","Deception technology","Log forwarding","UI design"]
    },
    {
      id: "monitor", code: "NSM", title: "Network monitoring", status: "Planned",
      indexTitle: "Network monitoring",
      diagram: {
        title: "Where the traffic copy goes",
        labels: [[72, 95, "Lab traffic"], [198, 44, "Managed switch"], [376, 216, "Network sensor"]],
        description: "The switch will forward lab traffic and send a copy through its mirror port to Zeek or Security Onion for inspection."
      },
      summary: "I will give the lab a way to observe traffic crossing the network.",
      sections: [["Planned scope", ["I will mirror traffic from a managed switch into Zeek or Security Onion for network security monitoring."]]],
      skills: ["Port mirroring","Network monitoring","Zeek / Security Onion"]
    },
    {
      id: "server", code: "SRV", title: "Home server & gaming PC", status: "Planned", note: "Saving for the build",
      indexTitle: "Home server",
      diagram: {
        title: "Inside the server build",
        labels: [[84, 35, "Ryzen 7 5700X"], [99, 224, "32 GB DDR4"], [246, 221, "Home server"], [397, 63, "1 TB NVMe"]],
        description: "The CPU, memory and storage will go into the home server. A GPU is planned later, along with a move to Proxmox for longer-running lab VMs."
      },
      summary: "I’m saving for a machine that can host the lab for longer sessions and later run more virtual machines.",
      sections: [["Planned build", ["AMD Ryzen 7 5700X (8 cores), 32 GB DDR4 and 1 TB NVMe, with a GPU to be added later."]],
        ["Future virtualisation", ["I will grow the lab into Proxmox with multiple VMs, a Kali Linux lab machine and a malware analysis sandbox."]]],
      skills: ["Hardware","Proxmox","Virtualisation"]
    }
  ],
  machines: [
    {id:"dc", name:"AD-DC01", role:"Domain controller", icon:"server", status:"Done", project:"ad", address:"192.168.10.10",
      note:"Windows Server 2022 runs the adlab.local domain. It handles accounts, groups and DNS on the isolated VirtualBox network."},
    {id:"client", name:"AD-CL01", role:"Windows client", icon:"monitor", status:"Done", project:"ad", address:"192.168.10.20",
      note:"This Windows 10 Pro client joined adlab.local after I corrected its DNS address from 198.168.10.10 to 192.168.10.10."},
    {id:"gateway", name:"pfSense", role:"Lab gateway", icon:"gateway", phase:"1", project:"soc", address:"192.168.10.1",
      note:"I installed the firewall, set the client gateway and verified internet access and DNS. Firewall rules and the CR-003 write-up are still to finish."},
    {id:"splunk", name:"Splunk VM", role:"Desktop · Ubuntu Server", icon:"server", phase:"3", project:"soc", address:"Ubuntu Server 24.04",
      note:"I plan to index Windows, Sysmon, firewall and LANL data in Splunk Enterprise. Its web UI will be available only on the home network."},
    {id:"edr", name:"LimaCharlie", role:"Cloud EDR", icon:"network", phase:"4", project:"soc", address:"HTTPS 443",
      note:"I plan to install a sensor on each Windows machine and send endpoint telemetry to LimaCharlie over HTTPS."}
  ],
  mapLabel: "adlab-net / 192.168.10.0/24",
  scriptPlan: "I plan to write seven small scripts myself, one per phase.",
  architecture: [
    ["Laptop · VirtualBox","Internal network adlab-net, 192.168.10.0/24. AD-DC01 (Windows Server 2022, .10) and AD-CL01 (Windows 10 Pro, .20) will each run Splunk Universal Forwarder, Sysmon and a LimaCharlie EDR sensor."],
    ["pfSense gateway","LAN 192.168.10.1, WAN bridged to the home network. The target policy is default deny with logging."],
    ["Desktop · Splunk Enterprise","Ubuntu Server 24.04 VM with wineventlog, sysmon, pfsense and lanl indexes. Home-network-only web UI. The planned ufw policy allows log ports only from pfSense."],
    ["Planned traffic","Windows and Sysmon events use TCP 9997 to Splunk. pfSense logs use UDP 5514 to Splunk. EDR telemetry uses HTTPS 443 to LimaCharlie cloud. Everything else will be blocked and logged."]
  ],
  workbench: {
    mistypedDns: "198.168.10.10",
    channels: [
      { id:"network", title:"Lab map", href:"#lab-map", link:"Open lab map" },
      { id:"dns", title:"DNS repair", href:"#project/ad", link:"Read the DNS repair" },
      { id:"lockout", title:"Account lockout policy", href:"#project/tickets", link:"Read the lockout change" }
    ]
  },
  routes: [
    {id:"windows", label:"Windows logs", source:"AD-DC01 / AD-CL01", from:["dc","client"], target:"Splunk VM", port:"TCP 9997", to:"splunk"},
    {id:"firewall", label:"Firewall logs", source:"pfSense", from:["gateway"], target:"Splunk VM", port:"UDP 5514", to:"splunk"},
    {id:"endpoint", label:"EDR telemetry", source:"AD-DC01 / AD-CL01", from:["dc","client"], target:"LimaCharlie", port:"HTTPS 443", to:"edr"}
  ],
  accessJourney: {
    share: "SalesShare",
    stops: [
      {label:"The drive mapping", plate:"GPO", note:"The Sales drive was missing. I used gpresult to inspect the applied policy and traced the failure to a malformed UNC path."},
      {label:"The permissions", plate:"ACCESS", note:"I scoped the drive mapping to the Sales OU and restricted the folder with both share and NTFS permissions."},
      {label:"The access test", plate:"SMB", note:"I tested the share with different accounts. A Sales member could write files. A non-member was refused access, and a disabled account could no longer sign in."}
    ],
    changeRequestPhase: "1"
  },
  phases: [
    ["0","Prep","Done","VM snapshots, Splunk Developer licence, desktop virtualisation enabled, new SSD installed and bridged-networking test passed."],
    ["1","pfSense gateway · CR-003","In progress","Firewall installed, client gateway set, internet and DNS verified. Firewall rules and write-up still to finish."],
    ["2","Logging foundation","Planned","Audit policy GPO for logon, Kerberos, account and group changes, process creation with command lines, and PowerShell script block logging. Add Sysmon with a community configuration."],
    ["3","Splunk on Ubuntu","Planned","Set up the VM, forwarders, firewall log ingestion and add-ons."],
    ["4","EDR sensors","Planned","Install LimaCharlie on both Windows machines and write one rule for encoded PowerShell."],
    ["5","Five detections","Planned","First, write plain-English logic and safe test plans for each detection. Then test and document the five core detections."],
    ["5b","Measure on public data","Planned","Evaluate detections on public security events before and after tuning."],
    ["5c","Metrics dashboard","Planned","Present detection results in a dashboard."],
    ["6","Investigation INC-001","Planned","Investigate a simulation on my own lab machines from first alert through containment."],
    ["7","Package and publish","Planned","Package the work and publish the lab documentation."]
  ],
  detections: [
    ["D1","Brute force followed by success","Many failed logons (4625) for one account followed by a success (4624).","T1110"],
    ["D2","Account lockout","Event 4740 on the domain controller, including the caller computer.","T1110"],
    ["D3","Privileged group change","A member added to Domain Admins, Enterprise Admins or Administrators (4728, 4732, 4756).","T1098"],
    ["D4","Encoded PowerShell","-EncodedCommand in process creation (4688 or Sysmon 1), with script content from 4104.","T1059.001, T1027"],
    ["D5","Firewall deny spike","One internal source hitting many blocked ports or hosts in minutes.","T1046"],
    ["D6 · optional","Configuration drift","Group Policy changes outside an approved change window (5136, 4739).","T1484.001"]
  ],
  detectionPlan:"I will document what each rule detects, its logic, safe tests, false positives, response steps and limitations. All tests will use harmless commands and my own test accounts on my own lab machines.",
  incident: {
    title:"INC-001 · planned simulation",
    summary:"On my own lab machines, I will investigate a simulated sequence of password guessing, a successful sign-in, addition to Domain Admins and encoded PowerShell.",
    steps:["Review alerts and build a timeline in Splunk.","Confirm the activity using endpoint evidence.","Contain the incident by disabling the account, removing group membership and resetting its password.","Write the incident report and record time to detect and time to contain."],
    metrics:[["Time to detect","[measured after Phase 6]"],["Time to contain","[measured after Phase 6]"]]
  },
  measurement:{
    plan:"I will evaluate the detections against Los Alamos National Laboratory (LANL) cyber-security events with labelled red-team activity and/or OTRF Security-Datasets, and report results before and after tuning.",
    metrics:[
      ["Precision","[measured after Phase 5b]","[measured after Phase 5b]"],
      ["Recall","[measured after Phase 5b]","[measured after Phase 5b]"],
      ["False positives per day","[measured after Phase 5b]","[measured after Phase 5b]"]
    ]
  },
  scripts:["Connectivity check","Audit-policy check","Failed-logon extractor","Safe test-event generator","Incident timeline builder","AD access review","Group Policy drift check"],
  roadmap:[
    {project:"ad",label:"AD lab"},{project:"tickets",label:"Tickets",detail:"Partly complete · paused"},
    {title:"SANS × RBC Cyber Quest CTF",label:"Cyber Quest",symbol:"flag",status:"Done",detail:"Top 50 · October 2026",summary:"I followed TCP and UDP streams in Wireshark, recovered transferred files and decoded layered encodings in CyberChef."},
    {project:"soc",label:"Mini-SOC"},{project:"grc",label:"GRC review",detail:"Next iteration"},
    {title:"Arduino, ESP32 & Raspberry Pi add-ons",label:"Lab add-ons",symbol:"hardware",projects:["hardware","pi"]},
    {project:"lambda",label:"Lambda"},{project:"cloudtrail",label:"CloudTrail"},{project:"server",label:"Home server",detail:"Proxmox, Kali Linux and malware analysis sandbox"}
  ],
  skillGroups: [
    {title:"Windows & identity", sourceLabel:"Read the Microsoft 365 onboarding ticket", source:"https://github.com/jsaraza/it-support-ticket-portfolio/blob/3c94f21e019517fb3bbc25fe5f6692a5da90b0d6/docs/tickets/TICKET-009-m365-new-starter.md",
      skills:["Windows Server 2022","Windows 10","Active Directory","ADUC","Group Policy","GPMC","Microsoft 365","Entra ID","MFA"],
      example:"I joined a Windows 10 client to my domain and provisioned a Microsoft 365 account with a licence, mailbox, SharePoint access and MFA."},
    {title:"Networking & support tools", sourceLabel:"Read the AD troubleshooting notes", source:"https://github.com/jsaraza/ad-help-desk-labs/blob/5afc690dd8355eee9d4e05ee28fcc5fbfacc4559/README.md",
      skills:["TCP/IP","IPv4 subnetting","Static IPv4 addressing","DNS","SMB","pfSense","VirtualBox","ipconfig","ping","nslookup","gpresult","gpupdate","net use / net view / net share"],
      example:"A mistyped DNS address kept my client from joining the domain. I corrected it, then used gpresult to track down a separate drive-mapping fault."},
    {title:"Access & service desk", sourceLabel:"Read the asset register", source:"https://github.com/jsaraza/it-support-ticket-portfolio/blob/3c94f21e019517fb3bbc25fe5f6692a5da90b0d6/docs/asset-register.md",
      skills:["NTFS permissions","Security groups","Account lockout policy","Least privilege","Onboarding and offboarding","Ticket documentation","Incident triage","Escalation","Service levels","Asset management","Change management"],
      example:"I tested SalesShare with member and non-member accounts. In a separate audit I recorded three risks across three assets, including an unpatched domain controller."},
    {title:"Security & forensics", sourceLabel:"Cyber Quest in my résumé", source:"assets/jaime-saraza-resume.pdf",
      skills:["Wireshark","tshark","CyberChef","binwalk","ExifTool","hashcat"],
      example:"At Cyber Quest I followed TCP and UDP streams, exported files from packet captures and used CyberChef to decode layered encodings."},
    {title:"Software development", sourceLabel:"See the Java networking coursework", source:"https://github.com/jsaraza/CMPT371JaimeSarazaA3/tree/1bc0b2762b78e27b9ed4975c5ba95a5acd15d156",
      skills:["Java","Spring Boot","REST APIs","Unit testing","Python","C/C++","JavaScript","Git","GitHub"],
      example:"My networking coursework includes TCP and UDP clients and servers written in Java. For a client’s Spring Boot app, I worked on the database schema, REST endpoints and unit tests."}
  ]
};
