# Brumadinho Public Finance Dashboard 📊

A modern, interactive dashboard for visualizing public finances of Brumadinho, featuring real-time data visualization, multi-language support, and theme customization.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- 🌍 **Multi-language Support** - Available in Portuguese 🇧🇷, English 🇺🇸, and Spanish 🇪🇸
- 🎨 **Theme Toggle** - Switch between light and dark modes with smooth transitions
- 📈 **Interactive Charts** - Built with Highcharts and Recharts for dynamic data visualization
- 💰 **Financial Metrics** - Track revenues, expenses, commitments, and balances
- 📱 **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- ⚡ **Performance Optimized** - Built with Next.js 15 for fast page loads
- 🎯 **Type-Safe** - 100% TypeScript for better development experience

## 🛠️ Tech Stack

### Core
- **Framework**: [Next.js 15.5](https://nextjs.org/) (React 18.3)
- **Language**: TypeScript 5.5
- **Styling**: Tailwind CSS 3.4

### Data Visualization
- [Highcharts](https://www.highcharts.com/) 12.4 with Drilldown support
- [Recharts](https://recharts.org/) 2.12

### State & Utilities
- [Zustand](https://zustand-demo.pmnd.rs/) 4.5 - State management
- [Axios](https://axios-http.com/) 1.7 - HTTP requests
- [Lucide React](https://lucide.dev/) - Icon library

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dash-os-leice.git
   cd dash-os-leice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
dash-os-leice/
├── src/
│   ├── app/
│   │   ├── api/data/        # API routes for data
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/
│   │   ├── sections/        # Page sections
│   │   │   ├── Hero.tsx     # Hero banner
│   │   │   ├── Stats.tsx    # Financial stats cards
│   │   │   └── Charts.tsx   # Data visualizations
│   │   ├── ui/              # Reusable UI components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   └── Footer.tsx       # Footer
│   ├── i18n/                # Internationalization
│   │   ├── en.json          # English translations
│   │   ├── es.json          # Spanish translations
│   │   └── pt.json          # Portuguese translations
│   ├── lib/
│   │   ├── i18n.tsx         # i18n utilities
│   │   └── theme.tsx        # Theme management
│   └── styles/
│       └── globals.css      # Global styles
├── public/                  # Static assets
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
└── package.json
```

## 🌐 Internationalization

The dashboard supports three languages out of the box:

- **Portuguese (pt)** - Default
- **English (en)**
- **Spanish (es)**

To add a new language:
1. Create a new JSON file in `src/i18n/`
2. Add translations following the existing structure
3. Update the language selector in the Navbar

## 🎨 Theming

The application features dynamic theming with:
- **Light Mode** - Clean, professional appearance
- **Dark Mode** - Reduced eye strain for extended use
- Smooth transitions between themes
- Theme-aware visual elements (animated sun/moon icons)

## 📊 Financial Metrics

The dashboard tracks key financial indicators:

### Revenue Metrics
- **Realized** - Actual revenue collected
- **Initial Forecast** - Original budget prediction
- **Updated Forecast** - Revised budget estimates

### Expense Metrics
- **Committed** - Funds allocated
- **Liquidated** - Payments processed
- **Balance to Commit** - Available funds
- **Fixed** - Planned expenditure

## 🔗 API Routes

- `GET /api/data` - Fetches financial data (revenues and expenses)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built for the Brumadinho municipality
- Data visualization powered by Highcharts and Recharts
- Icons by Lucide React

---

**Note**: This is a demonstration project. Financial data displayed is for illustrative purposes.
