# Gadha Anil — Personal Portfolio Website

A clean, modern, pastel-themed personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Gadha Anil**, B.Tech Computer Science and Engineering (Cyber Security) student and Aspiring Ethical Hacker.

## Folder Structure

```text
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   ├── profile-placeholder.svg
    │   └── project-sih-placeholder.svg
    └── resume/
        └── README.txt
```

## How to Customize

### 1. Adding Images
- **Profile Photo**: Save your photo (e.g., `profile.jpg`) inside `assets/images/` and update the `<img>` `src` in `index.html` under `#about` from `assets/images/profile-placeholder.svg` to `assets/images/profile.jpg`.
- **Project Screenshots**: Save screenshots in `assets/images/` and update the `<img>` `src` inside each `.project-card` in `#projects`.

### 2. Uploading Your Resume
1. Export your resume as a PDF named `Gadha_Anil_Resume.pdf`.
2. Place it inside `assets/resume/Gadha_Anil_Resume.pdf`.
3. Once placed there, the **Download Resume** buttons and **Resume PDF Preview** will work automatically when hosted or served over HTTP/HTTPS.

### 3. Updating Personal Information & Placeholders
Search `index.html` for bracketed placeholders (`[...]`) to fill in:
- **Education** (`#education`): College Name, College Location, Starting Year, Expected Graduation Year, Relevant Subjects, and Academic Activities.
- **Hackathons** (`#hackathons`): Hackathon Year, Team Name, Event Details, Personal Contribution, Technologies Used, and Participation Certificate link.
- **Social & Contact Links** (`#home`, `#contact`, `footer`): Update `href` attributes on social icons (and remove `data-social-placeholder` once real URLs are added), and fill in your Email, LinkedIn, GitHub, and optional WhatsApp in `#contact`.

### 4. Adding Projects & Skills
- **Projects**: Copy an existing `<article class="project-card card reveal">` block in `#projects` and update the title, category, description, technologies, status, image, GitHub link, and Live Demo link.
- **Skills**: Add a new `<article class="skill-card">` inside the appropriate category in `#skills`, or expand the **Technical Knowledge & Upcoming Skills** section.

### 5. Configuring the Contact Form
The contact form in `#contact` uses **Formspree** (`https://formspree.io`):
1. Create a free form at [formspree.io](https://formspree.io).
2. Copy your form ID (e.g., `abcdwxyz`).
3. In `index.html`, replace `YOUR_FORMSPREE_ID` in `<form id="contact-form" action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">`.

## Deployment
Because this site uses pure HTML, CSS, and JavaScript with no build step, you can deploy the `portfolio/` folder directly to:
- **GitHub Pages**: Push the contents of `portfolio/` to a GitHub repository and enable Pages in repository Settings.
- **Netlify**: Drag and drop the `portfolio/` folder into Netlify Drop.
- **Vercel / Cloudflare Pages**: Connect your repository and set the root/output directory to `portfolio`.

