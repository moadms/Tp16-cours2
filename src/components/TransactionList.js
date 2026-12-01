import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 text-center text-slate-400 text-sm">
        Chargement des transactions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-rose-200 p-6 text-rose-600 text-sm">
        Erreur de chargement : {error.message}
      </div>
    );
  }

  const transactions = data?.allTransactions || [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Historique des Transactions</h2>
          <p className="text-xs text-slate-400 mt-0.5">Query GraphQL : allTransactions</p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
          {transactions.length} opération(s)
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-100 rounded-xl">
          Aucune transaction enregistrée pour le moment.
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => {
            const isDepot = tx.type === 'DEPOT';
            return (
              <div
                key={tx.id}
                className="border border-slate-200/80 rounded-xl p-4 bg-slate-50/60 hover:bg-white hover:shadow-sm transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold ${
                      isDepot
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {isDepot ? '↓' : '↑'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {isDepot ? 'Dépôt' : 'Retrait'} · Compte #{tx.compte?.id}
                    </p>
                    <p className="text-xs text-slate-400">Date : {tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-base font-extrabold ${
                      isDepot ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {isDepot ? '+' : '-'}{Number(tx.montant).toLocaleString('fr-FR')} €
                  </p>
                  <span
                    className={`inline-block mt-0.5 px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      isDepot
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {tx.type}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
