import type { RegistroEcf, RegimeTributario } from './regimeTributario';

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | JsonObject;
export type JsonObject = { [key: string]: JsonValue };

export type Estado = {
  id?: number;
  nome?: string;
  sigla?: string;
};

export type Cidade = {
  id?: number;
  nome?: string;
};

export type Atividade = {
  id?: string;
  descricao?: string;
};

export type InscricaoEstadual = {
  inscricao_estadual?: string;
  ativo?: boolean;
  atualizado_em?: string;
  estado?: Estado;
};

type QualificacaoSocietaria = { id?: number | string; descricao?: string | null };

type SocioCnpjWs = {
  nome?: string | null;
  qualificacao_socio?: QualificacaoSocietaria | null;
  nome_representante?: string | null;
  qualificacao_representante?: QualificacaoSocietaria | string | null;
};

type SocioReceita = {
  nome_socio?: string | null;
  codigo_qualificacao_socio?: number | null;
  qualificacao_socio?: string | null;
  nome_representante_legal?: string | null;
  codigo_qualificacao_representante_legal?: number | null;
  qualificacao_representante_legal?: string | null;
};

export type Estabelecimento = {
  cnpj?: string;
  tipo?: string;
  nome_fantasia?: string | null;
  situacao_cadastral?: string;
  data_situacao_cadastral?: string;
  motivo_situacao_cadastral?: string | null;
  situacao_especial?: string | null;
  data_situacao_especial?: string | null;
  data_inicio_atividade?: string;
  atividade_principal?: Atividade;
  atividades_secundarias?: Atividade[];
  tipo_logradouro?: string | null;
  logradouro?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cep?: string | null;
  ddd1?: string | null;
  telefone1?: string | null;
  ddd2?: string | null;
  telefone2?: string | null;
  email?: string | null;
  cidade?: Cidade;
  estado?: Estado;
  inscricoes_estaduais?: InscricaoEstadual[];
  regimes_tributarios?: RegistroEcf[] | null;
  ente_federativo_responsavel?: string | null;
};

export type CnpjResponse = {
  cnpj_raiz?: string;
  razao_social?: string;
  capital_social?: string;
  atualizado_em?: string;
  porte?: { id?: string; descricao?: string };
  natureza_juridica?: { id?: string; descricao?: string };
  simples?: { simples?: string | null; mei?: string | null } | null;
  regimeTributario?: RegimeTributario;
  estabelecimento?: Estabelecimento;
  _ieOrigem?: 'publica' | 'comercial' | 'sintegraws' | 'nuvemfiscal' | 'sefaz_a1' | 'manual' | 'custom_salvo';
  _ieAtualizadoEm?: string;
  _provedorOrigem?: 'cnpj_ws' | 'minhareceita' | 'brasilapi';
  qsa?: SocioReceita[] | null;
  socios?: SocioCnpjWs[] | null;
};

export type LookupStatus = 'idle' | 'loading' | 'success' | 'error';
