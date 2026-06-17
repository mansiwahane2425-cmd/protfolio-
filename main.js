document.addEventListener("DOMContentLoaded", () => {
  // Ensure portfolioData exists
  if (typeof portfolioData === "undefined") {
    console.error("portfolioData is not loaded. Please ensure portfolio-data.js is imported before main.js");
    return;
  }

  // 1. Navbar Scroll Effect
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      // Change icon between menu and x depending on state
      const menuIcon = menuToggle.querySelector("i");
      if (menuIcon) {
        if (navLinks.classList.contains("active")) {
          menuIcon.setAttribute("data-lucide", "x");
        } else {
          menuIcon.setAttribute("data-lucide", "menu");
        }
        lucide.createIcons();
      }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const menuIcon = menuToggle.querySelector("i");
        if (menuIcon) {
          menuIcon.setAttribute("data-lucide", "menu");
          lucide.createIcons();
        }
      });
    });
  }

  // 3. Render Profile/Hero Data
  document.querySelector(".logo").textContent = portfolioData.logoText || "Portfolio";
  document.querySelector(".badge").textContent = portfolioData.welcomeBadge || "👋 Welcome";
  
  // Hero Title with Text Gradient name
  const nameSpan = document.createElement("span");
  nameSpan.className = "text-gradient";
  nameSpan.textContent = portfolioData.name;
  const heroTitle = document.querySelector(".hero-title");
  heroTitle.innerHTML = "Hi, I'm ";
  heroTitle.appendChild(nameSpan);

  document.querySelector(".hero-subtitle").textContent = portfolioData.title;
  document.querySelector(".hero-description").textContent = portfolioData.bio;
  
  // Hero Visual Image
  const heroPhoto = document.querySelector(".hero-photo");
  if (heroPhoto) {
    heroPhoto.src = portfolioData.avatarUrl || "assets/avatar.png";
    heroPhoto.alt = portfolioData.name;
  }

  // Resume Button Link
  const resumeBtn = document.querySelector('a[href="/resume.pdf"]');
  if (resumeBtn && portfolioData.resumeUrl) {
    resumeBtn.href = portfolioData.resumeUrl;
  }

  // Navbar Social Links
  const navSocialLinks = document.querySelector(".social-links");
  if (navSocialLinks) {
    navSocialLinks.innerHTML = `
      <a href="${portfolioData.github}" target="_blank" rel="noreferrer" class="social-icon" aria-label="GitHub">
        <i data-lucide="github" size="20"></i>
      </a>
      <a href="${portfolioData.linkedin}" target="_blank" rel="noreferrer" class="social-icon" aria-label="LinkedIn">
        <i data-lucide="linkedin" size="20"></i>
      </a>
      <a href="#contact" class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem;">
        <i data-lucide="mail" size="16"></i> Contact
      </a>
    `;
  }

  // 4. Render Skills
  const skillsGrid = document.querySelector(".skills-grid");
  if (skillsGrid && portfolioData.skills) {
    skillsGrid.innerHTML = ""; // Clear placeholders

    portfolioData.skills.forEach(category => {
      // Map iconType to Lucide icon string
      let iconName = "cpu";
      if (category.iconType === "ml") iconName = "brain";
      else if (category.iconType === "backend") iconName = "server";
      else if (category.iconType === "frontend") iconName = "code-2";
      else if (category.iconType === "tools") iconName = "terminal";

      const card = document.createElement("div");
      card.className = "skill-card glass-panel fade-in";
      
      const skillHeader = document.createElement("div");
      skillHeader.className = "skill-header";
      skillHeader.innerHTML = `
        <div class="skill-icon ${category.iconType}-icon">
          <i data-lucide="${iconName}" size="24"></i>
        </div>
        <h3 class="skill-title">${category.title}</h3>
      `;
      card.appendChild(skillHeader);

      const skillList = document.createElement("ul");
      skillList.className = "skill-list";
      
      category.skills.forEach(skill => {
        const li = document.createElement("li");
        li.className = "skill-item";
        li.innerHTML = `<span class="skill-bullet"></span>${skill}`;
        skillList.appendChild(li);
      });
      card.appendChild(skillList);
      
      skillsGrid.appendChild(card);
    });
  }

  // 5. Render Projects
  const projectsGrid = document.querySelector(".projects-grid");
  if (projectsGrid && portfolioData.projects) {
    projectsGrid.innerHTML = ""; // Clear placeholders

    portfolioData.projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "project-card glass-panel fade-in";

      const imgContainer = document.createElement("div");
      imgContainer.className = "project-image-container";
      imgContainer.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
        <div class="project-links">
          <a href="${project.github}" target="_blank" rel="noreferrer" class="glass-icon" aria-label="GitHub Repository">
            <i data-lucide="github" size="20"></i>
          </a>
          <a href="${project.live}" target="_blank" rel="noreferrer" class="glass-icon" aria-label="Live Demo">
            <i data-lucide="external-link" size="20"></i>
          </a>
        </div>
      `;
      card.appendChild(imgContainer);

      const content = document.createElement("div");
      content.className = "project-content";
      
      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;
      content.appendChild(title);

      const desc = document.createElement("p");
      desc.className = "project-description";
      desc.textContent = project.description;
      content.appendChild(desc);

      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.tags.forEach(tag => {
        const span = document.createElement("span");
        span.className = "project-tag";
        span.textContent = tag;
        tags.appendChild(span);
      });
      content.appendChild(tags);

      card.appendChild(content);
      projectsGrid.appendChild(card);
    });
  }

  // 6. Render Contact Info
  const emailLink = document.querySelector('a[href^="mailto:"]');
  if (emailLink) {
    emailLink.href = `mailto:${portfolioData.email}`;
    emailLink.textContent = portfolioData.email;
  }
  
  const locationP = document.querySelector(".contact-method:nth-child(2) p");
  if (locationP) {
    locationP.textContent = portfolioData.location;
  }

  const contactSocials = document.querySelector(".contact-socials");
  if (contactSocials) {
    contactSocials.innerHTML = `
      <a href="${portfolioData.github}" target="_blank" rel="noreferrer" class="social-btn">
        <i data-lucide="github" size="20"></i> GitHub
      </a>
      <a href="${portfolioData.linkedin}" target="_blank" rel="noreferrer" class="social-btn linkedin">
        <i data-lucide="linkedin" size="20"></i> LinkedIn
      </a>
    `;
  }

  // Footer Copyright Info
  const footerP = document.querySelector("footer p");
  if (footerP) {
    const currentYear = new Date().getFullYear();
    footerP.innerHTML = `&copy; ${currentYear} ${portfolioData.name}. Built with premium HTML, CSS & JS.`;
  }

  // 7. Initialize Lucide Icons after DOM injections
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 8. Contact Form Handling
  const contactForm = document.getElementById("contactForm");
  const toast = document.getElementById("successToast");

  if (contactForm && toast) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const nameVal = document.getElementById("formName").value.trim();
      const emailVal = document.getElementById("formEmail").value.trim();
      const messageVal = document.getElementById("formMessage").value.trim();

      if (!nameVal || !emailVal || !messageVal) {
        alert("Please fill in all fields.");
        return;
      }

      // Simulate form submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        // Show success toast
        toast.classList.add("show");
        
        // Reset button and form
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.reset();

        // Hide toast after 4 seconds
        setTimeout(() => {
          toast.classList.remove("show");
        }, 4000);
      }, 1500);
    });
  }
});
