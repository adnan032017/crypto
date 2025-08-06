# CryptoPortfolio Frontend

This is the React frontend for the Unified Cryptocurrency Portfolio Platform.

## Features

- **Real-time Portfolio Tracking**: Monitor your cryptocurrency holdings across multiple exchanges
- **Advanced Analytics**: Performance metrics, historical data, and visualizations
- **Unified Trading**: Execute trades across Binance, Coinbase, and other major exchanges
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Secure Authentication**: OAuth 2.0 and JWT-based authentication
- **Modern UI**: Built with React Bootstrap for a clean, professional interface

## Technology Stack

- **Frontend**: React.js 18.2.0
- **UI Framework**: React Bootstrap 2.8.0
- **Styling**: Bootstrap 5.3.1 + Custom CSS
- **Charts**: Chart.js 4.4.0 + React Chart.js 2
- **HTTP Client**: Axios 1.5.0
- **Icons**: React Icons 4.10.1
- **Notifications**: React Toastify 9.1.3

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Backend server running on http://localhost:5000

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd crypto-portfolio-platform/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will open in your browser at http://localhost:3000.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Environment Variables

Create a `.env` file in the frontend directory with:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.js
│   │       └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Portfolio.js
│   │   ├── Trading.js
│   │   ├── Analytics.js
│   │   └── Profile.js
│   ├── services/
│   │   └── api.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## API Integration

The frontend connects to the backend API through the `api.js` service file which provides:

- **Authentication**: Login, register, profile management
- **Portfolio**: Holdings, analytics, performance tracking
- **Trading**: Trade execution, order management, history
- **Prices**: Real-time price data, historical charts

## Development Guidelines

1. Always use the AuthContext for authentication state
2. Use React Bootstrap components for consistent styling
3. Follow the established folder structure
4. Use the API service for all backend communications
5. Implement proper error handling and loading states

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For support, please open an issue in the repository or contact the development team.
