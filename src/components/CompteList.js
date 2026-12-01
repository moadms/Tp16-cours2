import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  if (loading) return <p className="text-gray-500">Chargement des comptes...</p>;
  if (error) return <p className="text-red-500">Erreur : {error.message}</p>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Liste des Comptes</h2>
      <div className="space-y-4">
        {data?.allComptes?.map((compte) => (
          <div key={compte.id} className="border rounded-lg p-4 bg-gray-50">
            <p className="font-semibold text-gray-700">ID : {compte.id}</p>
            <p className="text-green-600 font-bold">Solde : {compte.solde} €</p>
            <p className="text-sm text-gray-500">
              Date de création : {compte.dateCreation}
            </p>
            <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800">
              {compte.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompteList;
