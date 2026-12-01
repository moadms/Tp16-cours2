import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 text-center text-slate-400 text-sm">
        Chargement des comptes...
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

  const comptes = data?.allComptes || [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Liste des Comptes</h2>
          <p className="text-xs text-slate-400 mt-0.5">Query GraphQL : allComptes</p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
          {comptes.length} compte(s)
        </span>
      </div>

      {comptes.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-100 rounded-xl">
          Aucun compte enregistré. Créez votre premier compte ci-dessus !
        </div>
      ) : (
        <div className="space-y-3">
          {comptes.map((compte) => (
            <div
              key={compte.id}
              className="border border-slate-200/80 rounded-xl p-4 bg-slate-50/60 hover:bg-white hover:shadow-sm transition-all flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">#{compte.id}</span>
                  <span
                    className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full ${
                      compte.type === 'EPARGNE'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {compte.type}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  Créé le {compte.dateCreation}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-extrabold text-slate-800">
                  {Number(compte.solde).toLocaleString('fr-FR')} €
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompteList;
