import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import {
  GET_ALL_TRANSACTIONS,
  GET_ALL_COMPTES,
  GET_TRANSACTION_STATS,
} from '../graphql/queries';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState('DEPOT');

  const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [
      { query: GET_ALL_TRANSACTIONS },
      { query: GET_ALL_COMPTES },
      { query: GET_TRANSACTION_STATS },
    ],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction({
        variables: {
          transaction: {
            compteId,
            montant: parseFloat(montant),
            date: new Date().toISOString().split('T')[0],
            type,
          },
        },
      });
      setCompteId('');
      setMontant('');
      setType('DEPOT');
    } catch (err) {
      console.error("Erreur lors de l'ajout de la transaction :", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 space-y-5"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Ajouter une Transaction</h2>
          <p className="text-xs text-slate-400 mt-0.5">Mutation GraphQL : addTransaction</p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600">
          Opération
        </span>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-medium">
          Erreur : {error.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            ID du Compte
          </label>
          <input
            type="text"
            value={compteId}
            onChange={(e) => setCompteId(e.target.value)}
            required
            placeholder="Ex : 1"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Montant (€)
          </label>
          <input
            type="number"
            step="0.01"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
            placeholder="Ex : 500.00"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
          Type d'opération
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        >
          <option value="DEPOT">⬆️ Dépôt (Crédit)</option>
          <option value="RETRAIT">⬇️ Retrait (Débit)</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white py-2.5 px-4 rounded-xl text-sm font-semibold shadow-sm hover:shadow transition-all disabled:opacity-60"
      >
        {loading ? 'Enregistrement...' : 'Valider la transaction'}
      </button>
    </form>
  );
};

export default TransactionForm;
