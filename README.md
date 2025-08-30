# Bluebird Immersion

This project is a modern, responsive web application for Bluebird Group, designed to provide an immersive and engaging user experience. It showcases the company's diverse services through a visually rich interface with 3D-realistic elements.

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── public/               # Static assets
├── src/
│   ├── app/              # Main application routes and pages
│   │   ├── globals.css   # Global CSS styles and Tailwind directives
│   │   ├── layout.tsx    # Root layout for the application
│   │   └── page.tsx      # The main landing page component
│   ├── components/       # Reusable React components
│   │   ├── icons.tsx     # Custom SVG icons
│   │   ├── layout/       # Layout components (Header, Footer)
│   │   ├── sections/     # Components for each section of the page
│   │   └── ui/           # UI components from ShadCN
│   └── lib/              # Utility functions
│       └── utils.ts      # General utility functions (e.g., cn for classnames)
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Tools and Frameworks

- **Next.js**: A React framework for building server-rendered applications.
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that enhances code quality.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **ShadCN/UI**: A collection of beautifully designed, reusable components.
- **Lucide React**: A library of simply beautiful and consistent icons.

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later)
- [npm](https://www.npmjs.com/) or another package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server and view the application in your browser, run:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`. Any changes you make to the code will be automatically reflected in the browser.

### Building for Production

To create an optimized production build of the application, run:

```bash
npm run build
```

This command will generate a `.next` folder with the production-ready application.
