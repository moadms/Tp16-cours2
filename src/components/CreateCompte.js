import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState('COURANT');

  const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveCompte({
        variables: {
          compte: {
            solde: parseFloat(solde),
            dateCreation: new Date().toISOString().split('T')[0],
            type,
          },
        },
      });
      setSolde('');
      setType('COURANT');
    } catch (err) {
      console.error('Erreur lors de la création du compte :', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Créer un Compte</h2>
      {error && <p className="text-red-500 text-sm">Erreur : {error.message}</p>}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Solde :
        </label>
        <input
          type="number"
          step="0.01"
          value={solde}
          onChange={(e) => setSolde(e.target.value)}
          required
          placeholder="Entrez le solde initial"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="COURANT">Courant</option>
          <option value="EPARGNE">Épargne</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition"
      >
        {loading ? 'Création...' : 'Créer un compte'}
      </button>
    </form>
  );
};

export default CreateCompte;
