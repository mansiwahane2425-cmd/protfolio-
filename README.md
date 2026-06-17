# Premium Developer Portfolio Website

A premium, modern, single-page developer portfolio website with dynamic data rendering, frosted glass glassmorphic cards, glowing radial gradients, floating animations, and mobile-responsive layouts.

Inspired by the design of `portfolio-rho-umber-30.vercel.app`, this website requires no Node.js compilation or packaging. It runs instantly on any server or local filesystem.

## Project Structure

```
c:\Users\mansi\Downloads\ploipu/
├── index.html            # Main markup and SEO metadata
├── style.css             # Unified styling system, glassmorphism, animations, grids
├── portfolio-data.js     # Data configuration file (edit here to change content)
├── main.js               # Logic to dynamically render sections and handle form
├── run.py                # Helper script to launch local web server
└── assets/
    └── avatar.png        # Profile avatar picture
```

## Running Locally

To preview your website locally:

1. Open a terminal (PowerShell, Command Prompt, or terminal emulator).
2. Navigate to this directory (if not already there):
   ```bash
   cd c:\Users\mansi\Downloads\ploipu
   ```
3. Run the helper server script:
   ```bash
   python run.py
   ```
4. A web browser window will automatically launch to `http://localhost:8000/` showing the portfolio.

*Note: Alternatively, you can just double-click `index.html` to open it in a browser, though running via `run.py` ensures all local asset paths resolve correctly.*

## Customizing Your Content

You do not need to touch any HTML/CSS to customize the site's contents! Everything is centralized in **[portfolio-data.js](file:///c:/Users/mansi/Downloads/ploipu/portfolio-data.js)**. 

Open `portfolio-data.js` and update the values inside the `portfolioData` object:

### Basic Information
- **`name`**: Your name (displayed in large gradient text in the Hero section and in the footer).
- **`title`**: Your professional headline (e.g., "AI/ML Engineer & Full-Stack Developer").
- **`bio`**: Your introductory paragraph.
- **`email`**: Your primary email address (automatically configures the mailto: link).
- **`location`**: Your location (e.g., "Remote" or "New York, US").
- **`github`**: Your full GitHub profile URL.
- **`linkedin`**: Your full LinkedIn profile URL.
- **`avatarUrl`**: Path to your profile picture (defaults to `assets/avatar.png`).
- **`resumeUrl`**: Path to your resume PDF (e.g. `assets/resume.pdf` - drop your PDF into the assets folder).

### Updating Skills
Skills are grouped into cards (like "Machine Learning & AI", "Backend Development", etc.).
- Each card has an `iconType` which is mapped to a Lucide icon:
  - `"ml"` -> Brain icon
  - `"backend"` -> Server icon
  - `"frontend"` -> Code icon
  - `"tools"` -> Terminal icon
- The `skills` field is an array of strings representing individual bullet points. Add/remove items as you wish.

### Updating Projects
Projects are defined in the `projects` array:
- **`title`**: Project title.
- **`description`**: Project summary description.
- **`tags`**: Array of technology pill tags (e.g., `["Python", "Flask", "React"]`).
- **`github`**: URL to the GitHub repository.
- **`live`**: URL to the live demo.
- **`image`**: URL or local path to the project thumbnail card image. You can use Unsplash URLs or local image files inside the `assets/` folder.

## Styling Adjustments

To tweak colors, glows, gradients, or typography:
- All core tokens are defined at the top of **[style.css](file:///c:/Users/mansi/Downloads/ploipu/style.css)** inside the `:root` pseudo-class.
- For example, to change the purple accent color to green, update `--accent-color: #8b5cf6;` to your preferred hex code (e.g., `#10b981`).
