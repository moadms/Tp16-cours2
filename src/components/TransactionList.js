import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

  if (loading) return <p className="text-gray-500">Chargement des transactions...</p>;
  if (error) return <p className="text-red-500">Erreur : {error.message}</p>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Historique des Transactions</h2>
      <div className="space-y-3">
        {data?.allTransactions?.map((tx) => (
          <div key={tx.id} className="border rounded-lg p-4 bg-gray-50 flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-700">
                {tx.type} — {tx.montant} €
              </p>
              <p className="text-sm text-gray-500">
                Date : {tx.date} | Compte ID : {tx.compte?.id}
              </p>
            </div>
            <span
              className={`px-2 py-1 text-xs font-semibold rounded ${
                tx.type === 'DEPOT'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {tx.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
