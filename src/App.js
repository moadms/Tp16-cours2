import { ApolloProvider } from '@apollo/client';
import { client } from './apollo/client';
import StatsBanner from './components/StatsBanner';
import CompteList from './components/CompteList';
import CreateCompte from './components/CreateCompte';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import './App.css';

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-slate-100">
        {/* Top Navigation Bar */}
        <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">⚡</span>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Banque GraphQL Dashboard
                </h1>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                React + Apollo Client (TP 16) connecté à Spring Boot GraphQL (TP 15)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Port : 8082 (/graphql)</span>
              </div>
              <a
                href="http://localhost:8082/graphiql"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-pink-500 hover:bg-pink-600 text-white shadow-sm transition"
              >
                ▶ GraphiQL (:8082)
              </a>
              <a
                href="http://localhost:8082/swagger-ui.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm transition"
              >
                📘 Swagger (:8082)
              </a>
              <a
                href="http://localhost:8082/h2-console"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition"
              >
                🗄️ H2 Console
              </a>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          <StatsBanner />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <CreateCompte />
              <CompteList />
            </div>
            <div className="space-y-6">
              <TransactionForm />
              <TransactionList />
            </div>
          </div>
        </main>
      </div>
    </ApolloProvider>
  );
}

export default App;
