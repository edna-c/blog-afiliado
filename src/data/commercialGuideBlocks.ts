import { produtos } from './products';
import type { CommercialProduct, ComparisonColumnKey, ComparisonRow } from '../types/commercial';
import electroluxFe5igCardImage from '../assets/images/cards/optimized/electrolux-fe5ig-card-premium.webp';

export type CommercialGuideId =
	| 'melhor-fogao-5-bocas'
	| 'melhor-fogao-4-bocas'
	| 'melhor-fogao-mesa-de-vidro'
	| 'melhor-cooktop-5-bocas'
	| 'melhor-cooktop-4-bocas';

/** Fallback único para rótulo do CTA ML quando o produto não define `mlCtaText`. */
export const DEFAULT_MERCADO_LIVRE_CTA_TEXT = 'VER PREÇO NO MERCADO LIVRE';
export const DEFAULT_SHOPEE_CTA_TEXT = 'VER OFERTA NA SHOPEE';
/** Microcopy de frete/entrega — padrão de alta conversão (cooktop 5 bocas / CRO-004). */
export const FREIGHT_MERCADO_LIVRE_CTA_TEXT =
	'👉 Ver preço, frete grátis e entrega rápida no Mercado Livre';
export const FREIGHT_SHOPEE_CTA_TEXT = '👉 Ver preço, frete grátis e entrega rápida na Shopee';

export type CommercialTopProductsCopy = {
	eyebrow: string;
	heading: string;
	introParagraphs: string[];
	ctaParagraph: string;
};

export type CommercialComparisonCopy = {
	heading: string;
	introParagraphs: string[];
	footerNote?: string;
	footerCta?: string;
};

export type HeroRankingLine = {
	/** Classes Tailwind de cor (ex.: text-pop). */
	toneClass: string;
	text: string;
};

export type CommercialGuideBlock = {
	topProducts: CommercialProduct[];
	comparisonRows: ComparisonRow[];
	topProductsCopy: CommercialTopProductsCopy;
	comparisonCopy: CommercialComparisonCopy;
	reviewPathPrefix: string;
	/** Box de ranking no Hero editorial (🥇 / 🥈 / 🥉). */
	heroRanking: HeroRankingLine[];
	/** H2 pós-ranking: pergunta/decisão explícita (ex.: “Qual o melhor…?”). */
	heroDecisionHeading?: string;
	/** Trust line logo após o ranking / antes da próxima ação. */
	heroTrustLine?: string;
	/** Fragmentos markdown pós-tabela (ids da collection `melhores`). */
	moduleIds: readonly string[];
	/** Substantivo nos aria-labels de CTA (default: fogão). */
	productNoun?: string;
	/** Colunas da tabela; se omitido, usa preço / avaliação / melhor para. */
	comparisonColumns?: ComparisonColumnKey[];
	/** Rótulo da coluna de compra na tabela (default: Ação). */
	purchaseColumnLabel?: string;
	/** Microcopy curta do CTA ML na tabela (default: Ver preço no Mercado Livre — {modelo}). */
	comparisonMlCtaShort?: boolean;
	/** Omite CTAs ML/Shopee da tabela; links de análise e CTAs fora da tabela permanecem. */
	hideComparisonAffiliateCtas?: boolean;
	/** Omite a coluna de compra/ação da tabela. Usar quando ela não tiver mais CTA nem link. */
	hideComparisonActionColumn?: boolean;
};

const melhorFogao5Bocas: CommercialGuideBlock = {
	topProductsCopy: {
		eyebrow: 'Escolha',
		heading: 'Os 3 melhores fogões 5 bocas',
		introParagraphs: [
			'Alguns links podem gerar comissão para o site, sem custo para você. Preço e estoque só na loja.',
		],
		ctaParagraph: '',
	},
	comparisonCopy: {
		heading: 'Qual a diferença entre os três?',
		introParagraphs: [],
	},
	reviewPathPrefix: '/melhores/melhor-fogao-5-bocas/#analises-detalhadas',
	heroRanking: [
		{
			toneClass: 'text-pop',
			text: '🥇 Melhor geral: Electrolux FE5IG — vapor, cavidade selada e Tripla Chama',
		},
		{
			toneClass: 'text-cta',
			text: '💰 Alternativa: Brastemp BFS5NCR — 96 L, 2 prateleiras e vidro interno removível',
		},
		{
			toneClass: 'text-amber-300',
			text: '🔥 Entrada: Consul CFS5NAR — 96 L, 1 prateleira e vidro interno vedado',
		},
	],
	heroTrustLine: 'Preços, frete e estoque podem variar.',
	comparisonColumns: ['oven', 'shelves', 'doorGlass', 'resources'],
	purchaseColumnLabel: 'Onde comprar',
	comparisonMlCtaShort: true,
	moduleIds: [
		'_melhor-fogao-5-bocas-justificativas',
		'_melhor-fogao-5-bocas-como-avaliamos',
		'_melhor-fogao-5-bocas-perfil',
		'_melhor-fogao-5-bocas-antes',
		'_melhor-fogao-5-bocas-aprofundar',
	],
	topProducts: [
		{
			name: 'Electrolux FE5IG',
			badge: '🥇 Melhor geral',
			badgeTone: 'emerald',
			basePrice: 'Confira na loja',
			benefits: [
				'Para quem usa bastante o forno',
				'Vapor, cavidade selada e Tripla Chama',
				'Um conjunto de recursos voltado a quem busca mais possibilidades no preparo',
			],
			socialProof: '',
			reviewSlug: 'electrolux',
			productId: 'electroluxFE5IG',
			mercadoLivreUrl: produtos.electroluxFE5IG.ml,
			shopeeUrl: produtos.electroluxFE5IG.shopee,
			mlCtaText: 'Ver preço do Electrolux FE5IG',
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: electroluxFe5igCardImage,
			imageAlt: 'Fogão Electrolux FE5IG 5 bocas em inox com mesa inox',
			featured: true,
		},
		{
			name: 'Brastemp BFS5NCR',
			badge: '💰 Custo-benefício',
			badgeTone: 'pop',
			basePrice: 'Confira na loja',
			benefits: [
				'Para quem valoriza espaço interno e praticidade',
				'Forno de 96 L e duas prateleiras',
				'Vidro interno removível para facilitar a limpeza',
			],
			socialProof: '',
			reviewSlug: 'brastemp',
			productId: 'brastempBFS5NCR',
			mercadoLivreUrl: produtos.brastempBFS5NCR.ml,
			shopeeUrl: produtos.brastempBFS5NCR.shopee,
			mlCtaText: 'Ver preço do Brastemp BFS5NCR',
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-fogao-5-bocas/brastemp-bfs5ncr.webp',
			imageAlt: 'Fogão Brastemp BFS5NCR 5 bocas em inox',
		},
		{
			name: 'Consul CFS5NAR',
			badge: '🔥 Entrada',
			badgeTone: 'amber',
			basePrice: 'Confira na loja',
			benefits: [
				'Para quem procura uma opção mais essencial',
				'Forno de 96 L e uma prateleira',
				'Vidro vedado e proposta mais simples',
			],
			socialProof: '',
			reviewSlug: 'consul',
			productId: 'consulCFS5NAR',
			mercadoLivreUrl: produtos.consulCFS5NAR.ml,
			shopeeUrl: produtos.consulCFS5NAR.shopee,
			mlCtaText: 'Ver preço do Consul CFS5NAR',
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-fogao-5-bocas/consul-cfs5nab.webp',
			imageAlt: 'Fogão Consul CFS5NAR 5 bocas em inox',
		},
	],
	comparisonRows: [
		{
			badge: 'Melhor geral',
			recommended: true,
			model: 'Electrolux FE5IG',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: 'Mais recursos no forno e Tripla Chama',
			slug: 'electrolux',
			productId: 'electroluxFE5IG',
			links: produtos.electroluxFE5IG,
		},
		{
			badge: 'Custo-benefício',
			model: 'Brastemp BFS5NCR',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: '96 L, duas prateleiras, vidro removível',
			slug: 'brastemp',
			productId: 'brastempBFS5NCR',
			links: produtos.brastempBFS5NCR,
		},
		{
			badge: 'Entrada',
			model: 'Consul CFS5NAR',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐☆',
			bestFor: '96 L, uma prateleira, vidro vedado',
			slug: 'consul',
			productId: 'consulCFS5NAR',
			links: produtos.consulCFS5NAR,
		},
	],
};

const melhorFogao4Bocas: CommercialGuideBlock = {
	topProductsCopy: {
		eyebrow: 'Escolha rápida',
		heading: 'Os 3 melhores fogões 4 bocas — comparativo direto',
		introParagraphs: [
			'Alguns links podem gerar comissão para o site, sem custo para você. Os preços podem variar, então vale conferir no momento da compra.',
			'Confira abaixo os modelos recomendados neste guia. As justificativas de cada medalha continuam mais adiante na página.',
		],
		ctaParagraph:
			'Agora veja os modelos selecionados, <strong class="font-semibold text-on-ink-body">ofertas atualizadas hoje</strong> — estoque pode variar; use os botões para <strong class="font-semibold text-on-ink-body">ver disponibilidade</strong> na loja.',
	},
	comparisonCopy: {
		heading: 'Tabela comparativa: melhores fogões 4 bocas',
		introParagraphs: [
			'Compare os três modelos do ranking sem sair desta página.',
			'A tabela reúne preço de referência, nota e o perfil de cada medalha para acelerar a decisão.',
			'Se o foco for só economia, a coluna “Melhor para” aponta rápido o custo-benefício.',
		],
		footerCta: 'Continue lendo para ver por que cada medalha existe e qual perfil combina com você.',
	},
	reviewPathPrefix: '/melhores/melhor-fogao-4-bocas/#analises-detalhadas',
	heroRanking: [
		{ toneClass: 'text-pop', text: '🥇 Melhor geral: Consul CFO4NAR — acendimento automático e inox no dia a dia' },
		{ toneClass: 'text-cta', text: '🥈 Melhor premium: Electrolux Efficient FE4IW — quando quer PerfectCook ou VaporBake' },
		{ toneClass: 'text-amber-300', text: '🥉 Melhor custo-benefício: Atlas Mônaco Plus — quando quer gastar menos' },
	],
	moduleIds: [
		'_melhor-fogao-4-bocas-como-avaliamos',
		'_melhor-fogao-4-bocas-perfil',
		'_melhor-fogao-4-bocas-antes',
	],
	topProducts: [
		{
			name: 'Consul CFO4NAR',
			badge: '🥇 Melhor geral',
			badgeTone: 'emerald',
			basePrice: 'Confira na loja',
			benefits: [
				'Excelente equilíbrio entre preço e qualidade',
				'Mesa em inox resistente ao uso diário',
				'Acendimento automático nas bocas',
				'Forno Cleartec para os preparos do dia a dia',
			],
			socialProof: '⭐ Destaque do ranking 2026',
			reviewSlug: 'consul-cf04nar',
			productId: 'consulCF04NAR',
			mercadoLivreUrl: produtos.consulCF04NAR.ml,
			shopeeUrl: produtos.consulCF04NAR.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-fogao-4-bocas/consul-cf04nar.webp',
			imageAlt: 'Fogão Consul CFO4NAR 4 bocas inox com acendimento automático',
			featured: true,
		},
		{
			name: 'Electrolux Efficient FE4IW',
			badge: '🥈 Melhor premium',
			badgeTone: 'pop',
			basePrice: 'Confira na loja',
			benefits: [
				'Mesa inox e acabamento branco para cozinhas planejadas',
				'PerfectCook e VaporBake no forno',
				'Bivolt — mais flexibilidade na instalação',
				'Linha Efficient com visual mais atual',
			],
			socialProof: '⭐ Opção premium da categoria',
			reviewSlug: 'electrolux-fe4iw',
			productId: 'electroluxFE4IW',
			mercadoLivreUrl: produtos.electroluxFE4IW.ml,
			shopeeUrl: produtos.electroluxFE4IW.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-fogao-4-bocas/electrolux-fe4iw.webp',
			imageAlt: 'Fogão Electrolux Efficient FE4IW branco com mesa inox',
		},
		{
			name: 'Atlas Mônaco Plus',
			badge: '🥉 Melhor custo-benefício',
			badgeTone: 'amber',
			basePrice: 'Confira na loja',
			benefits: [
				'Excelente preço para a categoria',
				'Indicado para quem quer gastar menos na troca',
				'Mesa inox e uso simples',
				'Funcionamento simples',
			],
			socialProof: '✔ Destaque em economia',
			reviewSlug: 'atlas-monaco-plus',
			productId: 'atlasMonacoPlus',
			mercadoLivreUrl: produtos.atlasMonacoPlus.ml,
			shopeeUrl: produtos.atlasMonacoPlus.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-fogao-4-bocas/atlas-monaco-plus.webp',
			imageAlt: 'Fogão Atlas Mônaco Plus preto com mesa inox',
		},
	],
	comparisonRows: [
		{
			badge: 'Melhor geral',
			recommended: true,
			model: 'Consul CFO4NAR',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: 'Uso geral',
			slug: 'consul-cf04nar',
			productId: 'consulCF04NAR',
			links: produtos.consulCF04NAR,
		},
		{
			badge: 'Melhor premium',
			model: 'Electrolux Efficient FE4IW',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: 'Acabamento premium',
			slug: 'electrolux-fe4iw',
			productId: 'electroluxFE4IW',
			links: produtos.electroluxFE4IW,
		},
		{
			badge: 'Melhor custo-benefício',
			model: 'Atlas Mônaco Plus',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐☆',
			bestFor: 'Economia',
			slug: 'atlas-monaco-plus',
			productId: 'atlasMonacoPlus',
			links: produtos.atlasMonacoPlus,
		},
	],
};

const melhorFogaoMesaDeVidro: CommercialGuideBlock = {
	topProductsCopy: {
		eyebrow: 'Escolha rápida',
		heading: 'Os 3 melhores fogões 4 bocas com mesa de vidro — comparativo direto',
		introParagraphs: [
			'Alguns links podem gerar comissão para o site, sem custo para você. Os preços podem variar, então vale conferir no momento da compra.',
			'Confira abaixo os modelos de 4 bocas. As justificativas de cada medalha continuam mais adiante na página.',
		],
		ctaParagraph:
			'Agora veja os modelos selecionados, <strong class="font-semibold text-on-ink-body">ofertas atualizadas hoje</strong> — estoque pode variar; use os botões para <strong class="font-semibold text-on-ink-body">ver disponibilidade</strong> na loja.',
	},
	comparisonCopy: {
		heading: 'Tabela comparativa: fogões 4 bocas com mesa de vidro',
		introParagraphs: [
			'Compare os três modelos de 4 bocas sem sair desta página. A diferença está nas grades, no forno e no preço.',
			'A tabela reúne preço de referência, nota e o perfil de cada medalha para acelerar a decisão.',
			'Se o foco for só economia, a coluna “Melhor para” aponta rápido o custo-benefício.',
		],
		footerCta: 'Continue lendo para ver por que cada medalha existe e qual perfil combina com você.',
	},
	reviewPathPrefix: '/melhores/melhor-fogao-mesa-de-vidro/#analises-detalhadas',
	heroRanking: [
		{ toneClass: 'text-pop', text: '🥇 Melhor geral: Consul CFO4VAR' },
		{ toneClass: 'text-cta', text: '🥈 Melhor premium: Brastemp BFO4VAE' },
		{ toneClass: 'text-amber-300', text: '🥉 Melhor custo-benefício: Atlas Atenas Glass (Top Glass)' },
	],
	moduleIds: [
		'_melhor-fogao-mesa-de-vidro-justificativas',
		'_melhor-fogao-mesa-de-vidro-como-avaliamos',
		'_melhor-fogao-mesa-de-vidro-perfil',
		'_melhor-fogao-mesa-de-vidro-antes',
		'_melhor-fogao-mesa-de-vidro-aprofundar',
	],
	topProducts: [
		{
			name: 'Consul CFO4VAR',
			badge: '🥇 Melhor geral',
			badgeTone: 'emerald',
			basePrice: 'Confira na loja',
			benefits: [
				'4 bocas com mesa de vidro temperado',
				'Grades de ferro fundido para uso diário',
				'Forno Cleartec com boa rotina de limpeza',
				'Prateleira auto-deslizante no forno',
			],
			socialProof: '⭐ Destaque do ranking 2026',
			reviewSlug: 'consul-cfo4var',
			productId: 'consulCFO4VAR',
			mercadoLivreUrl: produtos.consulCFO4VAR.ml,
			shopeeUrl: produtos.consulCFO4VAR.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			imageVisualScale: 1,
			image: '/images/melhores/melhor-fogao-mesa-de-vidro/consul-cfo4var.webp',
			imageAlt: 'Fogão Consul CFO4VAR 4 bocas com mesa de vidro temperado',
			featured: true,
		},
		{
			name: 'Brastemp BFO4VAE',
			badge: '🥈 Melhor premium',
			badgeTone: 'pop',
			basePrice: 'Confira na loja',
			benefits: [
				'4 bocas com mesa de vidro e grades duplas',
				'Conjunto preto + vidro com presença premium',
				'Forno esmaltado ~61 L para o dia a dia',
				'Corta-gás e acendimento automático',
			],
			socialProof: '⭐ Opção premium da categoria',
			reviewSlug: 'brastemp-bfo4vae',
			productId: 'brastempBFO4VAE',
			mercadoLivreUrl: produtos.brastempBFO4VAE.ml,
			shopeeUrl: produtos.brastempBFO4VAE.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			imageVisualScale: 1,
			image: '/images/melhores/melhor-fogao-mesa-de-vidro/brastemp-bfo4vae.webp',
			imageAlt: 'Fogão Brastemp BFO4VAE 4 bocas preto com mesa de vidro e grades duplas',
		},
		{
			name: 'Atlas Atenas Glass (Top Glass)',
			badge: '🥉 Melhor custo-benefício',
			badgeTone: 'amber',
			basePrice: 'Confira na loja',
			benefits: [
				'4 bocas com mesa de vidro, gastando menos',
				'Acendimento automático e uso simples',
				'Forno ~50 L para rotina básica',
				'Boa disponibilidade comercial na faixa',
			],
			socialProof: '✔ Destaque em economia',
			reviewSlug: 'atlas-atenas-glass',
			productId: 'atlasAtenasGlass',
			mercadoLivreUrl: produtos.atlasAtenasGlass.ml,
			shopeeUrl: produtos.atlasAtenasGlass.shopee,
			mlCtaText: FREIGHT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: FREIGHT_SHOPEE_CTA_TEXT,
			imageVisualScale: 1,
			image: '/images/melhores/melhor-fogao-mesa-de-vidro/atlas-atenas-glass.webp',
			imageAlt: 'Fogão Atlas Atenas Glass (Top Glass) 4 bocas preto com mesa de vidro temperado',
		},
	],
	comparisonRows: [
		{
			badge: 'Melhor geral',
			recommended: true,
			model: 'Consul CFO4VAR',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: 'Uso geral em vidro',
			slug: 'consul-cfo4var',
			productId: 'consulCFO4VAR',
			links: produtos.consulCFO4VAR,
		},
		{
			badge: 'Melhor premium',
			model: 'Brastemp BFO4VAE',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐⭐',
			bestFor: 'Upgrade na mesa',
			slug: 'brastemp-bfo4vae',
			productId: 'brastempBFO4VAE',
			links: produtos.brastempBFO4VAE,
		},
		{
			badge: 'Melhor custo-benefício',
			model: 'Atlas Atenas Glass (Top Glass)',
			price: 'Confira na loja',
			rating: '⭐⭐⭐⭐☆',
			bestFor: 'Economia',
			slug: 'atlas-atenas-glass',
			productId: 'atlasAtenasGlass',
			links: produtos.atlasAtenasGlass,
		},
	],
};

const melhorCooktop5Bocas: CommercialGuideBlock = {
	productNoun: 'cooktop',
	comparisonColumns: ['burners', 'surface', 'grates', 'flame', 'ignition', 'dimensions', 'bestFor'],
	topProductsCopy: {
		eyebrow: 'Escolha rápida',
		heading: 'Três cooktops 5 bocas para comparar',
		introParagraphs: [
			'Alguns links podem gerar comissão para o site, sem custo para você. Os preços mudam conforme loja, estoque e promoção — vale conferir na hora da compra.',
			'Um tem grades de aço esmaltado, outro tem grades de ferro fundido, e o terceiro tem uma proposta mais simples.',
		],
		ctaParagraph:
			'Os preços mudam. Vale <strong class="font-semibold text-on-ink-body">conferir na loja</strong> na hora de comprar.',
	},
	comparisonCopy: {
		heading: 'Tabela comparativa: cooktop 5 bocas',
		introParagraphs: [
			'O que muda de verdade entre os três: o tipo de grade e o tipo de chama.',
			'Os três têm cinco bocas. Não é aí que eles se diferenciam.',
		],
		footerCta: 'Cada um serve a um jeito de cozinhar.',
	},
	reviewPathPrefix: '/melhores/melhor-cooktop-5-bocas/#analises-detalhadas',
	heroRanking: [
		{ toneClass: 'text-pop', text: '🥇 Electrolux KE5GR — equilíbrio no uso do dia a dia' },
		{ toneClass: 'text-cta', text: '🥈 Brastemp BDS75AE — grades de ferro fundido e controle de chama' },
		{ toneClass: 'text-amber-300', text: '🥉 Itatiaia Essencial — cinco bocas gastando menos' },
	],
	moduleIds: [
		'_melhor-cooktop-5-bocas-justificativas',
		'_melhor-cooktop-5-bocas-como-avaliamos',
		'_melhor-cooktop-5-bocas-perfil',
		'_melhor-cooktop-5-bocas-antes',
		'_melhor-cooktop-5-bocas-aprofundar',
	],
	topProducts: [
		{
			name: 'Electrolux KE5GR',
			badge: '🥇 Melhor equilíbrio',
			badgeTone: 'emerald',
			basePrice: 'Confira na loja',
			benefits: [
				'Mesa de vidro temperado e acendimento superautomático',
				'Dois queimadores rápidos e três semirrápidos (11.400 W no total)',
				'Grades de aço esmaltado fosco com quatro apoios',
				'Botões removíveis e queimadores selados',
			],
			socialProof: '⭐ Para quem cozinha no dia a dia',
			reviewSlug: 'electrolux-ke5gr',
			productId: 'electroluxKE5GR',
			mercadoLivreUrl: produtos.electroluxKE5GR.ml,
			shopeeUrl: produtos.electroluxKE5GR.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-5-bocas/electrolux-ke5gr.webp',
			imageAlt: 'Cooktop Electrolux KE5GR 5 bocas',
			featured: true,
		},
		{
			name: 'Brastemp BDS75AE',
			badge: '🥈 Grades e chama',
			badgeTone: 'pop',
			basePrice: 'Confira na loja',
			benefits: [
				'Grades de ferro fundido para apoiar melhor a panela',
				'Super Chama e Simmer — fogo mais alto e fogo baixo',
				'Mesa de vidro e acendimento superautomático',
				'Para quem cozinha com panela mais pesada',
			],
			socialProof: '⭐ Para quem quer mais controle da chama',
			reviewSlug: 'brastemp-bds75ae',
			productId: 'brastempBDS75AE',
			mercadoLivreUrl: produtos.brastempBDS75AE.ml,
			shopeeUrl: produtos.brastempBDS75AE.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-5-bocas/brastemp-bds75ae.webp',
			imageAlt: 'Cooktop Brastemp BDS75AE 5 bocas',
		},
		{
			name: 'Itatiaia Essencial 5 bocas',
			badge: '🥉 Melhor custo-benefício',
			badgeTone: 'amber',
			basePrice: 'Confira na loja',
			benefits: [
				'Cinco bocas com mesa de vidro temperado',
				'Acendimento automático e trempes individuais esmaltadas',
				'Dois queimadores rápidos e três semirrápidos (11,25 kW no total)',
				'Proposta mais simples, sem grades de ferro fundido',
			],
			socialProof: '✔ Para quem quer cinco bocas sem gastar tanto',
			reviewSlug: 'itatiaia-essencial',
			productId: 'itatiaiaEssencial5Bocas',
			mercadoLivreUrl: produtos.itatiaiaEssencial5Bocas.ml,
			shopeeUrl: produtos.itatiaiaEssencial5Bocas.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-5-bocas/itatiaia-essencial-3700000193.webp',
			imageAlt: 'Cooktop Itatiaia Essencial 5 bocas',
		},
	],
	comparisonRows: [
		{
			badge: 'Melhor equilíbrio',
			recommended: true,
			model: 'Electrolux KE5GR',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Uso do dia a dia',
			slug: 'electrolux-ke5gr',
			productId: 'electroluxKE5GR',
			links: produtos.electroluxKE5GR,
			burners: '5',
			surface: 'Vidro temperado',
			grates: 'Aço esmaltado fosco',
			flame: '2 rápidos + 3 semirrápidos',
			ignition: 'Superautomático',
			dimensions: '75 × 45 cm (L × P)',
		},
		{
			badge: 'Grades e chama',
			model: 'Brastemp BDS75AE',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Grade firme e controle',
			slug: 'brastemp-bds75ae',
			productId: 'brastempBDS75AE',
			links: produtos.brastempBDS75AE,
			burners: '5',
			surface: 'Vidro temperado',
			grates: 'Ferro fundido',
			flame: 'Super Chama e Simmer',
			ignition: 'Superautomático',
			dimensions: '73 × 46 cm (L × P)',
		},
		{
			badge: 'Custo-benefício',
			model: 'Itatiaia Essencial 5 bocas',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Gastar menos',
			slug: 'itatiaia-essencial',
			productId: 'itatiaiaEssencial5Bocas',
			links: produtos.itatiaiaEssencial5Bocas,
			burners: '5',
			surface: 'Vidro temperado',
			grates: 'Arame esmaltado',
			flame: '2 rápidos + 3 semirrápidos',
			ignition: 'Automático',
			dimensions: '73 × 45 cm (L × P)',
		},
	],
};

const melhorCooktop4Bocas: CommercialGuideBlock = {
	productNoun: 'cooktop',
	comparisonColumns: ['burners', 'surface', 'grates', 'flame', 'ignition', 'dimensions', 'bestFor'],
	topProductsCopy: {
		eyebrow: 'Escolha rápida',
		heading: 'Três cooktops 4 bocas para comparar',
		introParagraphs: [
			'Alguns links podem gerar comissão para o site, sem custo para você. Os preços mudam conforme loja, estoque e promoção — vale conferir na hora da compra.',
			'Dois têm mesa de vidro. O terceiro tem mesa de alumínio e grades de ferro fundido. A largura também não é a mesma.',
		],
		ctaParagraph:
			'Os preços mudam. Vale <strong class="font-semibold text-on-ink-body">conferir na loja</strong> na hora de comprar.',
	},
	comparisonCopy: {
		heading: 'O que muda entre estes três cooktops 4 bocas',
		introParagraphs: [
			'O que muda de verdade: o tampo, a medida da mesa e o tipo de grade.',
			'Os três têm quatro bocas e acendimento superautomático. Não é aí que eles se diferenciam.',
		],
		footerCta: 'Cada um serve a um jeito de bancada e de panela.',
	},
	reviewPathPrefix: '/melhores/melhor-cooktop-4-bocas/#analises-detalhadas',
	heroRanking: [
		{ toneClass: 'text-pop', text: '🥇 Electrolux KE4GR — equilíbrio no vidro, 8.400 W' },
		{ toneClass: 'text-cta', text: '🥈 Fischer Fit Line 4 bocas — medida mais compacta (55 cm)' },
		{ toneClass: 'text-amber-300', text: '🥉 Mueller MCG4BK — alumínio e grades de ferro fundido' },
	],
	moduleIds: [
		'_melhor-cooktop-4-bocas-justificativas',
		'_melhor-cooktop-4-bocas-como-avaliamos',
		'_melhor-cooktop-4-bocas-perfil',
		'_melhor-cooktop-4-bocas-antes',
		'_melhor-cooktop-4-bocas-aprofundar',
	],
	topProducts: [
		{
			name: 'Electrolux KE4GR',
			badge: '🥇 Equilíbrio no vidro',
			badgeTone: 'emerald',
			basePrice: 'Confira na loja',
			benefits: [
				'Mesa de vidro temperado e acendimento superautomático',
				'1 queimador rápido e 3 semirrápidos (8.400 W no total)',
				'Grades de aço esmaltado fosco com quatro apoios',
				'Queimadores selados e botões removíveis',
			],
			socialProof: '⭐ Para quem quer mesa de vidro no dia a dia',
			reviewSlug: 'electrolux-ke4gr',
			productId: 'electroluxKE4GR',
			mercadoLivreUrl: produtos.electroluxKE4GR.ml,
			shopeeUrl: produtos.electroluxKE4GR.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-4-bocas/electrolux-ke4gr.webp',
			imageAlt: 'Cooktop Electrolux KE4GR 4 bocas com mesa de vidro',
			featured: true,
		},
		{
			name: 'Fischer Fit Line 4 bocas',
			badge: '🥈 Medida mais compacta',
			badgeTone: 'pop',
			basePrice: 'Confira na loja',
			benefits: [
				'55 cm de largura — o mais estreito dos três',
				'Mesa de vidro temperado e acendimento superautomático',
				'Trempes Iron com quatro pontos de apoio',
				'Nicho informado em 51 × 36 cm',
			],
			socialProof: '⭐ Para quem tem um nicho menor na bancada',
			reviewSlug: 'fischer-fit-line',
			productId: 'fischerFitLine4Bocas',
			mercadoLivreUrl: produtos.fischerFitLine4Bocas.ml,
			shopeeUrl: produtos.fischerFitLine4Bocas.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-4-bocas/fischer-fit-line-4-bocas.webp',
			imageAlt: 'Cooktop Fischer Fit Line 4 bocas com Trempe Iron',
		},
		{
			name: 'Mueller MCG4BK',
			badge: '🥉 Alumínio e ferro fundido',
			badgeTone: 'amber',
			basePrice: 'Confira na loja',
			benefits: [
				'Mesa de alumínio anodizado — não é vidro',
				'Grades de ferro fundido com seis pontos de apoio',
				'Ultra Chama 2.400 W e boca auxiliar 1.000 W',
				'Acendimento superautomático e botões removíveis',
			],
			socialProof: '✔ Para quem prefere alumínio e grades de ferro fundido',
			reviewSlug: 'mueller-mcg4bk',
			productId: 'muellerMCG4BK',
			mercadoLivreUrl: produtos.muellerMCG4BK.ml,
			shopeeUrl: produtos.muellerMCG4BK.shopee,
			mlCtaText: DEFAULT_MERCADO_LIVRE_CTA_TEXT,
			shopeeCtaText: DEFAULT_SHOPEE_CTA_TEXT,
			image: '/images/melhores/melhor-cooktop-4-bocas/mueller-mcg4bk.webp',
			imageAlt: 'Cooktop Mueller MCG4BK 4 bocas com mesa de alumínio e grades de ferro fundido',
		},
	],
	comparisonRows: [
		{
			badge: 'Mesa de vidro e boa potência',
			recommended: true,
			model: 'Electrolux KE4GR',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Vidro no dia a dia',
			slug: 'electrolux-ke4gr',
			productId: 'electroluxKE4GR',
			links: produtos.electroluxKE4GR,
			burners: '4',
			surface: 'Vidro temperado',
			grates: 'Aço esmaltado fosco',
			flame: '1 rápido 3.000 W + 3 semirrápidos 1.800 W',
			ignition: 'Superautomático',
			dimensions: '60 × 45 cm (L × P)',
		},
		{
			badge: 'Medida mais compacta',
			model: 'Fischer Fit Line 4 bocas',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Bancada mais estreita',
			slug: 'fischer-fit-line',
			productId: 'fischerFitLine4Bocas',
			links: produtos.fischerFitLine4Bocas,
			burners: '4',
			surface: 'Vidro temperado',
			grates: 'Trempe Iron (aço e ferro)',
			flame: '1 rápido 3.000 W + 3 semirrápidos 1.750 W',
			ignition: 'Superautomático',
			dimensions: '55 × 46 cm (L × P)',
		},
		{
			badge: 'Alumínio e ferro',
			model: 'Mueller MCG4BK',
			price: 'Confira na loja',
			rating: '—',
			bestFor: 'Alumínio e ferro fundido',
			slug: 'mueller-mcg4bk',
			productId: 'muellerMCG4BK',
			links: produtos.muellerMCG4BK,
			burners: '4',
			surface: 'Alumínio anodizado',
			grates: 'Ferro fundido',
			flame: 'Ultra Chama 2.400 W, semirrápido 1.700 W, auxiliar 1.000 W',
			ignition: 'Superautomático',
			dimensions: '58,5 × 44 cm (L × P)',
		},
	],
};

export const commercialGuideBlocks: Record<CommercialGuideId, CommercialGuideBlock> = {
	'melhor-fogao-5-bocas': melhorFogao5Bocas,
	'melhor-fogao-4-bocas': melhorFogao4Bocas,
	'melhor-fogao-mesa-de-vidro': melhorFogaoMesaDeVidro,
	'melhor-cooktop-5-bocas': melhorCooktop5Bocas,
	'melhor-cooktop-4-bocas': melhorCooktop4Bocas,
};

export function getCommercialGuideBlock(guideId: CommercialGuideId): CommercialGuideBlock {
	return commercialGuideBlocks[guideId];
}

export function isCommercialGuideId(id: string): id is CommercialGuideId {
	return id in commercialGuideBlocks;
}

/** Produto destaque do ranking (mesmo objeto consumido pelos cards). */
export function getFeaturedCommercialProduct(block: CommercialGuideBlock): CommercialProduct {
	return block.topProducts.find((p) => p.featured) ?? block.topProducts[0]!;
}

/** Rótulo do CTA Mercado Livre — herda de `mlCtaText` do produto do bloco comercial. */
export function getMercadoLivreCtaLabel(product: CommercialProduct): string {
	return product.mlCtaText ?? DEFAULT_MERCADO_LIVRE_CTA_TEXT;
}

/** Rótulo do CTA Shopee — herda de `shopeeCtaText` do produto do bloco comercial. */
export function getShopeeCtaLabel(product: CommercialProduct): string {
	return product.shopeeCtaText ?? 'Ver oferta na Shopee';
}

/**
 * Reviews individuais já publicadas, indexadas por `reviewSlug` / `slug` do ranking.
 * Só inclui URLs existentes — sem inventar páginas.
 */
const EXISTING_REVIEW_URL_BY_GUIDE_SLUG: Record<CommercialGuideId, Partial<Record<string, string>>> = {
	'melhor-fogao-5-bocas': {
		electrolux: '/review-fogao-5-bocas-electrolux/',
		brastemp: '/review-fogao-5-bocas-brastemp/',
		consul: '/review-fogao-5-bocas-consul/',
	},
	'melhor-fogao-4-bocas': {
		'consul-cf04nar': '/review-fogao-4-bocas-consul/',
		'electrolux-fe4iw': '/review-fogao-4-bocas-electrolux/',
	},
	'melhor-fogao-mesa-de-vidro': {
		'consul-cfo4var': '/review-fogao-mesa-de-vidro-consul/',
	},
	'melhor-cooktop-5-bocas': {},
	'melhor-cooktop-4-bocas': {},
};

/** URL da review do SKU quando a página já existe; senão `null` (usar âncora de justificativa). */
export function getExistingProductReviewUrl(
	guideId: CommercialGuideId | undefined,
	slug: string,
): string | null {
	if (!guideId) {
		if (slug === 'electrolux' || slug === 'brastemp' || slug === 'consul') {
			return `/review-fogao-5-bocas-${slug}/`;
		}
		return null;
	}
	return EXISTING_REVIEW_URL_BY_GUIDE_SLUG[guideId][slug] ?? null;
}
