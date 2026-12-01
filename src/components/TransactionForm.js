import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_TRANSACTIONS, GET_ALL_COMPTES } from '../graphql/queries';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState('DEPOT');

  const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_TRANSACTIONS }, { query: GET_ALL_COMPTES }],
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
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Ajouter une Transaction</h2>
      {error && <p className="text-red-500 text-sm">Erreur : {error.message}</p>}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ID Compte :
        </label>
        <input
          type="text"
          value={compteId}
          onChange={(e) => setCompteId(e.target.value)}
          required
          placeholder="Ex: 1"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Montant :
        </label>
        <input
          type="number"
          step="0.01"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          required
          placeholder="Entrez le montant"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Type :
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="DEPOT">Dépôt</option>
          <option value="RETRAIT">Retrait</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-indigo-700 transition"
      >
        {loading ? 'Enregistrement...' : 'Ajouter la transaction'}
      </button>
    </form>
  );
};

export default TransactionForm;
