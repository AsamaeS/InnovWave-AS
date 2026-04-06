# 🌊 InnovWave - AI-Powered Working Capital Dashboard

InnovWave is an enterprise-grade financial operations dashboard for SME founders. It provides real-time insights into cash flow, surplus, and working capital, powered by AI and secured by **Auth0 Token Vault**.

## 🚀 Features

- **Financial Health Monitoring**: Real-time view of cash position, monthly burn, and runway.
- **AI-Powered Insights**: Strategic recommendations for inventory optimization and cost reduction.
- **Invoice Management**: Secure approval queue for pending payments.
- **Interactive Analytics**: Historical and projected cash flow charts using Recharts.
- **Enterprise-Grade Security**: Full integration with Auth0 and Token Vault for secure API access.

## 🔐 Security Architecture

InnovWave uses **Auth0 Token Vault** to securely manage access tokens for external APIs (Gmail, Plaid, Stripe, etc.).

- **OAuth flows** are handled entirely by Auth0, ensuring no credentials touch our servers.
- **Tokens are stored securely** in the Auth0 Token Vault, encrypted and isolated.
- **AI agents** act on behalf of users with delegated permissions, enabling automated workflows without exposing sensitive data.
- **No sensitive credentials** are exposed to the frontend or stored in our database.

This ensures enterprise-grade security while enabling intelligent automation and CFO-level financial management.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion.
- **Charts**: Recharts.
- **Authentication**: Auth0 Next.js SDK.
- **Security**: Auth0 Token Vault.
- **Icons**: Lucide React.

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- An Auth0 Tenant and Application configured.

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd innovwave-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the root directory and add your Auth0 credentials:
   ```env
   APP_BASE_URL=http://localhost:3000
   AUTH0_DOMAIN=your-auth0-domain
   AUTH0_CLIENT_ID=your-client-id
   AUTH0_CLIENT_SECRET=your-client-secret
   AUTH0_SECRET=your-session-secret
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📊 Mock Data

For demo purposes, the application uses mock financial data located in `src/data/mock-financials.json`. This allows for a full functional walkthrough of the dashboard, AI insights, and payment approvals without requiring live bank connections.

## License

MIT
