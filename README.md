# Vansh Mittal Portfolio

A polished React + Vite portfolio for Vansh Mittal using JavaScript, Tailwind CSS, Framer Motion, Lucide React, and EmailJS.

## Run Locally

```bash
pnpm install
pnpm run dev
```

## Resume

The resume download buttons point to:

```text
public/resume/Vansh-Mittal-Resume.pdf
```

Place the real PDF at that exact path. The current project has been wired to download it as `Vansh-Mittal-Resume.pdf`.

## EmailJS

Copy `.env.example` to `.env` and add your EmailJS values:

```text
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The contact form stays usable in demo mode when these values are empty and will send through EmailJS after credentials are provided.
