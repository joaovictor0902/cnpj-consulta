export type RegimeTributario = (
  | { nome: 'MEI' | 'Simples Nacional'; ano?: never }
  | { nome: 'Lucro Real' | 'Lucro Presumido'; ano: number }
) & { origem?: 'matriz' };

export function formatarRegimeTributario(regime?: RegimeTributario): string {
  if (!regime) return 'Não informado';
  if (regime.origem !== 'matriz') return regime.nome;

  return regime.ano ? `${regime.nome} (ECF da matriz, ${regime.ano})` : `${regime.nome} (matriz)`;
}

export type RegistroEcf = {
  ano?: number | string | null;
  regime_tributario?: string | null;
  forma_de_tributacao?: string | null;
  cnpj_da_scp?: string | null;
};

function identificarLucro(valor?: string | null) {
  switch (typeof valor === 'string' ? valor.trim().toUpperCase() : undefined) {
    case 'LUCRO REAL':
    case 'REAL':
    case 'REAL ANUAL':
    case 'REAL TRIMESTRAL':
      return 'Lucro Real';
    case 'LUCRO PRESUMIDO':
    case 'PRESUMIDO':
      return 'Lucro Presumido';
    default:
      return undefined;
  }
}

export function identificarRegimeTributario(
  mei: boolean | string | null | undefined,
  simples: boolean | string | null | undefined,
  registros?: RegistroEcf[] | null,
): RegimeTributario | undefined {
  if (mei === true || mei === 'S' || mei === 'Sim') return { nome: 'MEI' };
  if (simples === true || simples === 'S' || simples === 'Sim') return { nome: 'Simples Nacional' };
  if (!Array.isArray(registros)) return;

  let anoMaisRecente = 0;
  const regimes = new Set<ReturnType<typeof identificarLucro>>();
  for (const registro of registros) {
    if (!registro) continue;
    const ano = Number(registro.ano);
    if (registro.cnpj_da_scp || !Number.isInteger(ano) || ano < 1900 || ano < anoMaisRecente) continue;

    if (ano > anoMaisRecente) {
      anoMaisRecente = ano;
      regimes.clear();
    }
    regimes.add(identificarLucro(registro.regime_tributario || registro.forma_de_tributacao));
  }

  const [nome] = regimes;
  if (regimes.size === 1 && nome) return { nome, ano: anoMaisRecente };
}

