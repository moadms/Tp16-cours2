import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_TOTAL_SOLDE, GET_TRANSACTION_STATS } from '../graphql/queries';

const StatsBanner = () => {
  const { data: soldeData } = useQuery(GET_TOTAL_SOLDE);
  const { data: txData } = useQuery(GET_TRANSACTION_STATS);

  const count = soldeData?.totalSolde?.count ?? 0;
  const sum = soldeData?.totalSolde?.sum ?? 0;
  const sumDepots = txData?.transactionStats?.sumDepots ?? 0;
  const sumRetraits = txData?.transactionStats?.sumRetraits ?? 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Comptes</p>
          <p className="text-2xl font-extrabold text-slate-800 mt-1">{count}</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl font-bold">
          🏦
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Solde Global</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{sum.toLocaleString('fr-FR')} €</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl font-bold">
          💰
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Dépôts</p>
          <p className="text-2xl font-extrabold text-indigo-600 mt-1">+{sumDepots.toLocaleString('fr-FR')} €</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">
          📈
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Retraits</p>
          <p className="text-2xl font-extrabold text-rose-600 mt-1">-{sumRetraits.toLocaleString('fr-FR')} €</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-xl font-bold">
          📉
        </div>
      </div>
    </div>
  );
};

export default StatsBanner;
