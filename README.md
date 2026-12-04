# USA Virtual Numbers

A modern, beautiful website for renting USA virtual phone numbers with support for WhatsApp, SMS, Voice, and verification services.

## Features

- 🎯 **143+ Virtual Numbers** - Browse available phone numbers across all US states
- 💬 **WhatsApp Support** - Numbers specifically enabled for WhatsApp verification
- 🛡️ **Verification Services** - Compare 45+ companies offering number verification
- 📱 **Multiple Categories** - WhatsApp, SMS, Voice, MMS, and Verification
- 🔍 **Advanced Filtering** - Filter by state, region, category, and features
- 💳 **Payment Ready** - Stripe integration (MVP mock mode)
- 🎨 **Modern Design** - Clean, minimal 2026 design language with smooth animations
- 📊 **Company Comparison** - Comprehensive list of verification service providers

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Stripe** - Payment processing (mock mode for MVP)
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/NewLongMoney/USA-virtual-numbers.git
cd USA-virtual-numbers
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
usa-virtual-numbers/
├── src/
│   ├── components/      # Reusable components (Header, Footer)
│   ├── pages/          # Page components (Home, NumberDetail, Checkout, etc.)
│   ├── data/           # Mock data (numbers, companies)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles and animations
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies and scripts
```

## Features in Detail

### Number Categories
- **WhatsApp** - Numbers enabled for WhatsApp Business and verification
- **SMS** - Text messaging support
- **Voice** - Voice calling capabilities
- **MMS** - Multimedia messaging
- **Verification** - OTP and account verification support

### Verification Services
Compare 45+ companies including:
- Numgo, SMSVerifyy, Telnum (WhatsApp specialists)
- Twilio, Vonage, RingCentral (Enterprise solutions)
- Google Voice, Hushed, Burner (Personal/Privacy)
- CallHippo, KrispCall, OpenPhone (Business VoIP)
- And many more...

## Payment Integration

The site includes Stripe integration in MVP mock mode. To enable real payments:

1. Replace the test publishable key in `src/pages/Checkout.jsx`:
```javascript
const stripePromise = loadStripe('pk_test_YOUR_ACTUAL_KEY')
```

2. Set up a backend server to handle payment processing
3. Integrate with your number provisioning system

## Design Philosophy

- **Clean & Minimal** - 2026 design language with focus on usability
- **Smooth Animations** - Professional, subtle animations throughout
- **Responsive** - Works beautifully on all device sizes
- **Accessible** - Semantic HTML and proper ARIA labels
- **Fast** - Optimized performance with Vite

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
- Primary colors (currently emerald green)
- Accent colors (currently amber/gold)

### Fonts
Custom fonts are loaded from Google Fonts:
- **Outfit** - Headings
- **DM Sans** - Body text
- **Space Grotesk** - Display/numbers

### Number Data
Edit `src/data/numbers.js` to modify:
- Number generation logic
- Pricing ranges
- Features and categories
- Area codes and locations

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support, email support@example.com or open an issue in the repository.

## Acknowledgments

- Research based on real virtual number service providers
- Design inspired by modern SaaS platforms
- Icons by [Lucide](https://lucide.dev)
- Fonts by [Google Fonts](https://fonts.google.com)

---

Built with ❤️ for the virtual number rental market


## Live URL
- No live deployment found.

---
Built by Kevin Milo of Captivart (captivart.art).
