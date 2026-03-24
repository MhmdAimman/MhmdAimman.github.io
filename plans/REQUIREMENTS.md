# Portfolio Requirements Document

## Project Overview

**Project Name:** Mohammed Aimman - Personal Portfolio Website  
**Version:** 2.0 (Warm & Friendly Theme)  
**Last Updated:** March 2024  
**Status:** Complete - Ready for Deployment

---

## 1. Personal Information

| Field | Value |
|-------|-------|
| **Full Name** | Mohammed Aimman |
| **Current Role** | Forward Deployment Engineer (FDE) at TinyMagiq |
| **Email** | mhmdaimman01@gmail.com |
| **Phone** | +91 90478 87460 |
| **LinkedIn** | linkedin.com/in/mohammed-aimman-709508289 |
| **GitHub** | github.com/MhmdAimman |

---

## 2. Education

| Degree | Institution | Years | CGPA | Status |
|--------|-------------|-------|------|--------|
| MCA | University College of Engineering, BIT-Campus, Anna University, Trichy | 2024-2026 | 7.8 | Currently Pursuing |
| BCA | Jamal Mohamed College of Arts and Science (Autonomous), Trichy | 2021-2024 | 8.1 | Completed |

---

## 3. Experience

| Role | Company | Duration |
|------|---------|----------|
| Forward Deployment Engineer (FDE) | TinyMagiq | Currently Working |
| Data Science & Analytics Intern | Alchronix | July 2024 - August 2024 |

### 3.1 TinyMagiq (Current)
- **Role:** Forward Deployment Engineer (FDE)
- **Status:** Currently Working

### 3.2 Alchronix (Internship)
- **Role:** Data Science and Analytics Intern
- **Duration:** July 2024 - August 2024
- **Responsibilities:**
  - Developed a sentiment analysis model in Python to classify movie reviews and predict emotions
  - Performed comprehensive data cleaning and preprocessing
  - Conducted Exploratory Data Analysis (EDA) and created visualizations
  - Used standard ML libraries for model development and evaluation

---

## 4. Skills

### 4.1 Technical Skills

| Category | Skills |
|----------|--------|
| **Programming Languages** | Python (85%), Java (70%) |
| **ML/AI Frameworks** | Scikit-learn (75%), TensorFlow (65%) |
| **Libraries** | Pandas (80%), NumPy (80%), Streamlit (70%) |
| **Databases & Tools** | MySQL (80%), n8n AI Automation (75%) |

### 4.2 Soft Skills

- Communication
- Teamwork
- Leadership
- Time Management
- Rapport Building

---

## 5. Projects

### 5.1 AI Resume Critiquer
- **Tech Stack:** Python, Streamlit, NLP, Scikit-learn
- **Description:** AI-powered resume analyzer with ATS compatibility, keyword extraction, and real-time feedback generation
- **Features:**
  - Keyword extraction and skill gap identification
  - Role-based resume improvement suggestions
  - ATS compatibility analysis
  - Interactive web interface with real-time feedback

### 5.2 Movie Review Sentiment Analysis
- **Tech Stack:** Python, Scikit-learn, Pandas, Matplotlib
- **Description:** ML model that classifies movie reviews and predicts emotions using sentiment analysis
- **Features:**
  - Data cleaning and preprocessing
  - Exploratory Data Analysis (EDA)
  - Emotion prediction model
  - Visualization and reporting

### 5.3 Library Management System
- **Tech Stack:** Python, MySQL
- **Description:** Comprehensive software solution for managing library operations with database integration
- **Features:**
  - Book tracking and management
  - Journal and multimedia organization
  - MySQL database integration
  - Complete CRUD operations

---

## 6. Certifications

| Certification | Organization | Duration |
|---------------|--------------|----------|
| Best Performer - Titan LeAP | Naandi Foundation | 36 hours |
| Generative AI Mastery Workshop | NxtWave & OpenAI Academy | 8 hours |

### 6.1 Titan LeAP - Best Performer
- **Organization:** Naandi Foundation
- **Duration:** 36 hours
- **Skills:** Communication, Teamwork, Interview Preparation

### 6.2 Generative AI Mastery Workshop
- **Organization:** NxtWave & OpenAI Academy
- **Duration:** 8 hours
- **Skills:** AI Automation, Workflow Integration

---

## 7. Design Requirements

### 7.1 Theme
- **Style:** Warm & Friendly
- **Background:** Cream/warm white (#faf8f5)
- **Primary Accent:** Coral/Terracotta (#e07a5f)
- **Secondary Accent:** Sage Green (#81b29a)
- **Tertiary Accent:** Soft Yellow (#f2cc8f)

### 7.2 Typography
- **Headings:** Poppins (Google Fonts)
- **Body:** Inter (Google Fonts)
- **No monospace/code fonts**

### 7.3 Layout
- **Navigation:** Fixed top navigation bar
- **Mobile:** Hamburger menu
- **Cards:** Rounded corners (16px), subtle shadows
- **Sections:** Full-width, centered content
- **Content Alignment:** Centered containers, left-aligned text for readability

### 7.4 Animations
- Scroll reveal (fade in, slide up)
- Hover effects on cards (lift + shadow)
- Skill bar progress animation
- Smooth scroll navigation
- **NO:** Typing effect, glitch, particles, code animations

---

## 8. Content Requirements

### 8.1 Sections (8 Total)

1. **Hero**
   - Name: "Mohammed Aimman"
   - Tagline: "Forward Deployment Engineer | Python & AI Developer"
   - Brief description
   - CTA buttons: GitHub, LinkedIn, Contact

2. **About**
   - Profile summary (3 paragraphs)
   - Soft skills badges

3. **Education**
   - MCA at Anna University (2024-2026, CGPA 7.8, Pursuing)
   - BCA at Jamal Mohamed College (2021-2024, CGPA 8.1, Completed)

4. **Skills**
   - Programming Languages: Python, Java
   - ML & AI: Scikit-learn, TensorFlow
   - Libraries: Pandas, NumPy, Streamlit
   - Databases & Tools: MySQL, n8n AI

5. **Projects**
   - AI Resume Critiquer
   - Movie Review Sentiment Analysis
   - Library Management System

6. **Experience**
   - TinyMagiq (Current) - Forward Deployment Engineer
   - Alchronix (July-Aug 2024) - Data Science Intern

7. **Certifications**
   - Best Performer - Titan LeAP
   - Generative AI Mastery Workshop

8. **Contact**
   - Email, Phone, LinkedIn, GitHub links
   - Friendly intro text

### 8.2 Content Style
- **Human-readable text** (no code formatting)
- **NO** `/* */` or `//` comments
- **NO** code blocks (`class`, `const`, etc.)
- **NO** terminal-style formatting
- **NO** `@tag` mentions (use plain tags)
- Regular headings and paragraphs

---

## 9. Technical Requirements

### 9.1 Tech Stack
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid
- **Vanilla JavaScript** - No frameworks
- **No build tools required**

### 9.2 File Structure
```
portfolio/
├── index.html          (480 lines)
├── css/
│   └── style.css       (1061 lines)
├── js/
│   └── main.js         (156 lines)
├── assets/
│   └── (empty)
└── plans/
    └── REQUIREMENTS.md (this file)

Total: ~1910 lines
```

### 9.3 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### 9.4 Performance
- No external dependencies (except Google Fonts)
- Optimized CSS
- Minimal JavaScript
- Fast load time

### 9.5 Accessibility
- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast

### 9.6 SEO
- Meta description
- Open Graph tags
- Semantic headings hierarchy
- Mobile-friendly

---

## 10. Responsive Breakpoints

| Breakpoint | Width | Changes |
|------------|-------|---------|
| Desktop | > 1024px | Full layout, 2-column grids |
| Tablet | 768px - 1024px | Adjusted spacing, single column skills |
| Mobile | < 768px | Hamburger menu, single column |
| Small Mobile | < 480px | Further reduced sizing |

---

## 11. Features Implemented

| Feature | Status |
|---------|--------|
| Fixed top navigation | ✓ |
| Mobile hamburger menu | ✓ |
| Smooth scroll navigation | ✓ |
| Active section highlighting | ✓ |
| Scroll reveal animations | ✓ |
| Skill progress bars (animated) | ✓ |
| Card hover effects | ✓ |
| Responsive design | ✓ |
| Centered layout | ✓ |
| Clean typography | ✓ |

---

## 12. Deployment Options

- GitHub Pages
- Netlify
- Vercel
- Any static hosting

---

## 13. Version History

### v1.0 (Replaced)
- Dark theme (#0a0a0f)
- Code/terminal aesthetic
- Fixed sidebar navigation
- Typing animation
- Glitch effects
- Particle background
- `/* */` comments
- Code blocks
- `@tag` mentions
- JetBrains Mono font

### v2.0 (Current)
- Warm & Friendly theme
- Human-readable content
- Top navigation bar
- Clean, centered layout
- Poppins + Inter fonts
- No code-style formatting

---

## 14. Future Enhancements (Optional)

- [ ] Add profile photo
- [ ] Add project screenshots
- [ ] Add blog section
- [ ] Add dark mode toggle
- [ ] Add contact form (Formspree)
- [ ] Add Google Analytics
- [ ] Add more projects
- [ ] Add TinyMagiq responsibilities

---

## 15. Approval Checklist

- [x] Theme colors approved
- [x] Content reviewed
- [x] Sections finalized
- [x] Responsive design tested
- [x] All links working
- [ ] Deployed successfully

---

**Document Status:** Complete  
**Created:** March 2024  
**Last Updated:** March 2024
