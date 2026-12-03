# Patch Panel

Jim Saraza’s cybersecurity home lab portfolio. Static HTML, CSS and vanilla JavaScript. Fonts, the workbench illustration and the diagram assets are included. Open index.html in a browser to use it locally.

## Publish with GitHub Pages

1. Extract the GitHub Pages ZIP. Put index.html, styles.css, script.js, data.js, theme.js, cutaway.js, workbench.js, roadmap.js, roadmap.css, shelf-models.js and the assets folder at the root of your GitHub repository. In the development checkout these site files are in dist/.
2. Commit the files to main. Open Settings → Pages → Build and deployment. Choose **Deploy from a branch**, **main** and **/ (root)**, then save.
3. Once GitHub finishes deployment, open the URL shown under Pages. A project link such as #project/soc works when shared or refreshed under a repository subpath.

## Update the lab

Open data.js. In LAB.projects, find the project by id and edit status to **Done**, **In progress** or **Planned**. The project page, index, status filter and linked roadmap entries read this value. Update its summary, note, sections and repo when the evidence changes. Keep IDs stable to preserve shared links.

LAB.phases stores individual Mini-SOC phase states. Machines tied to a phase inherit its badge. LAB.machines, LAB.architecture and LAB.routes describe the physical topology and its intended flows. The built/target diagrams depict the current topology in this release. When equipment is connected, revise the relevant records and diagram positions to match the new wiring.

The workbench CRT cycles between the lab map, the DNS repair and the documented lockout policy change. Its dial and links use LAB.workbench. Route markers use the from and to machine IDs in LAB.routes.

The project index shows completed and in-progress work first. Select Planned in the status filter to open the archived project plans. Only completed and in-progress projects contribute links to the skills index. Edit LAB.skillGroups for the résumé skills and examples, and each project’s skills for techniques already demonstrated. Updating a status in data.js moves the entry automatically. Edit indexSummary to describe concrete work. Project evidence uses local, losslessly cropped screenshots with links to the original capture or change record. The contact section and résumé link read LAB.profile. The social preview image and its metadata are served from the site itself.

Selecting a project from a shelf feeds a full-screen punch card through the reader. Each column on the card encodes one UTF-8 byte of the project's title. The code, status and title come from the same project record. Escape skips the motion. Reduced motion and direct links open the notes immediately.

Each case opens with its own diagram. Edit its title, labels and description in the project’s diagram entry in data.js. Label coordinates use the 480 × 240 view box of the matching assets/case-<id>.svg drawing. Mini-SOC uses the existing network architecture instead.

The Roadmap switches between a circuit diagram and an ordered list. Both show completed and in-progress entries from LAB.roadmap in file order. Linked milestones inherit their project status, and label sets the short name on a socket. The diagram loads near the section and remembers the visitor’s view when browser storage is available.

LAB.accessJourney holds the three checks in the SalesShare cutaway, from Group Policy to permission testing. Select a stop for manual control. With reduced motion enabled the trays stay in a fixed exploded view.

LAB.profile holds the photo path, résumé PDF path, LinkedIn URL and email. Empty values show labelled placeholders. Use relative asset paths for files. Edit LAB.measurement and LAB.incident only when results have been measured.

## Browser security and tests

The portfolio serves its scripts, styles, fonts and images from the same origin. The Content Security Policy in index.html blocks inline scripts and style attributes, background network connections, frames, plug-ins, workers, changes to the document base URL and form submissions. External links use a no-referrer policy. GitHub Pages controls HTTP response headers, including HSTS. A rule limiting which other sites can frame the portfolio would require a `frame-ancestors` response header.

Use HTTPS for web links, a plain mailbox for email, and a local asset path for the photo. The résumé can use a local path or an HTTPS URL. The CRT links use in-page fragments. Treat data.js as trusted source code when reviewing commits.

The browser regression suite runs with Node.js, Playwright and Chromium in a development environment. Run `node --test _tests/browser-security.cjs` from the repository root. If using an installed Chromium instead of Playwright’s browser, set `PATCH_PANEL_CHROMIUM_PATH` to its executable. The suite serves test responses in memory and checks the browser policy, editable destinations, project navigation, themes and map at desktop and phone sizes.

## Content and assets

The first-person summaries are edited for length from Jim’s brief. The workbench is an original AI-generated concept illustration. The lab diagram follows the supplied architecture. Planned routes illustrate intended traffic. A separate GRC entry makes the planned second iteration of Project 3 directly linkable.

Barlow, Barlow Condensed and IBM Plex Mono are bundled under the SIL Open Font License. Their notices are in assets/.
