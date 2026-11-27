import type { CnpjResponse } from './types';

export const TITULO_QSA = 'Quadro de Sócios e Administradores (QSA)';
export const QSA_SEM_REGISTROS = 'A fonte consultada não retornou sócios ou administradores para este CNPJ.';

type Socio = {
  nome: string;
  qualificacao: string;
  representante: string;
  qualificacaoRepresentante: string;
};

function formatarQualificacao(descricao?: string | null, codigo?: number | string | null) {
  const texto = descricao?.trim() ?? '';
  const numero = Number(codigo);
  if (!Number.isInteger(numero) || numero <= 0) return texto;
  return [String(numero).padStart(2, '0'), texto].filter(Boolean).join(' - ');
}

export function extrairSocios(data: CnpjResponse): Socio[] {
  const socios = Array.isArray(data.socios) ? data.socios.filter(Boolean).map((socio) => {
    const qualificacaoRepresentante = socio.qualificacao_representante;
    return {
      nome: socio.nome?.trim() ?? '',
      qualificacao: formatarQualificacao(socio.qualificacao_socio?.descricao, socio.qualificacao_socio?.id),
      representante: socio.nome_representante?.trim() ?? '',
      qualificacaoRepresentante: typeof qualificacaoRepresentante === 'string'
        ? qualificacaoRepresentante.trim()
        : formatarQualificacao(qualificacaoRepresentante?.descricao, qualificacaoRepresentante?.id),
    };
  }) : [];

  if (Array.isArray(data.qsa)) {
    for (const socio of data.qsa) {
      if (!socio) continue;
      socios.push({
        nome: socio.nome_socio?.trim() ?? '',
        qualificacao: formatarQualificacao(socio.qualificacao_socio, socio.codigo_qualificacao_socio),
        representante: socio.nome_representante_legal?.trim() ?? '',
        qualificacaoRepresentante: formatarQualificacao(
          socio.qualificacao_representante_legal,
          socio.codigo_qualificacao_representante_legal,
        ),
      });
    }
  }

  const registros = new Map<string, Socio>();
  for (const socio of socios) {
    if (!socio.nome && !socio.qualificacao && !socio.representante) continue;
    const registro = socio.representante ? socio : { ...socio, qualificacaoRepresentante: '' };
    registros.set(JSON.stringify(registro), registro);
  }
  return [...registros.values()];
}
