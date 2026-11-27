import { useId } from 'react';
import { formatCurrencyBRL } from '../utils/format';
import { extrairSocios, QSA_SEM_REGISTROS, TITULO_QSA } from '../utils/qsa';
import type { CnpjResponse } from '../utils/types';

export function QsaSection({ data }: { data: CnpjResponse }) {
  const titleId = useId();
  const socios = extrairSocios(data);
  const capital = data.capital_social?.trim();

  return (
    <section aria-labelledby={titleId} className="space-y-4 rounded-lg border border-border-soft bg-white p-4 sm:p-5">
      <h2 id={titleId} className="text-base font-bold sm:text-lg">{TITULO_QSA}</h2>
      <dl className="text-sm">
        <dt className="font-semibold text-ink-muted">Capital social</dt>
        <dd>{capital ? formatCurrencyBRL(capital) : 'Não informado'}</dd>
      </dl>

      {socios.length > 0 ? (
        <ul className="divide-y divide-border-soft rounded-lg border border-border-soft">
          {socios.map((socio) => (
            <li key={JSON.stringify(socio)} className="space-y-3 break-words p-4 text-sm print:break-inside-avoid">
              <div>
                <p className="font-semibold">{socio.nome || 'Nome não informado'}</p>
                <p className="text-ink-muted">{socio.qualificacao || 'Qualificação não informada'}</p>
              </div>
              {socio.representante && (
                <div>
                  <p className="font-semibold text-ink-muted">Representante legal</p>
                  <p>{socio.representante}</p>
                  {socio.qualificacaoRepresentante && (
                    <p className="text-ink-muted">{socio.qualificacaoRepresentante}</p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-muted">{QSA_SEM_REGISTROS}</p>
      )}
    </section>
  );
}
