import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	affiliateLinkAttrs,
	isProductId,
	mlAffiliateAttrs,
	normalizePathname,
	pageSlugFromPathname,
	resolvePageType,
	resolveProductOfferUrl,
	shopeeAffiliateAttrs,
	shouldEmitAffiliateClick,
} from './affiliateTracking.ts';

describe('resolvePageType', () => {
	it('mapeia taxonomia P0', () => {
		assert.equal(resolvePageType('/'), 'home');
		assert.equal(resolvePageType('/melhores/'), 'hub');
		assert.equal(resolvePageType('/melhores/melhor-cooktop-5-bocas/'), 'ranking');
		assert.equal(resolvePageType('/melhores/melhor-cooktop-5-bocas'), 'ranking');
		assert.equal(resolvePageType('/melhores/melhor-cooktop-4-bocas/'), 'ranking');
		assert.equal(resolvePageType('/melhores/melhor-cooktop-4-bocas'), 'ranking');
		assert.equal(resolvePageType('/review-fogao-5-bocas-brastemp/'), 'review');
		assert.equal(resolvePageType('/brastemp-bfs5ncr-vale-a-pena/'), 'review');
		assert.equal(resolvePageType('/comparativo-fogao-4-vs-5-bocas/'), 'comparison');
		assert.equal(resolvePageType('/como-escolher-fogao-5-bocas/'), 'guide');
		assert.equal(resolvePageType('/como-escolher-fogao-mesa-de-vidro/'), 'guide');
		assert.equal(resolvePageType('/fogao-5-bocas-custo-beneficio/'), 'guide');
		assert.equal(resolvePageType('/fogao-atlas-e-bom/'), 'guide');
		assert.equal(resolvePageType('/fogao-atlas-e-bom'), 'guide');
		assert.equal(resolvePageType('/sobre/'), 'institutional');
		assert.equal(resolvePageType('/contato/'), 'institutional');
		assert.equal(resolvePageType('/politica-de-afiliados/'), 'institutional');
		assert.equal(resolvePageType('/blog/fogao-4-bocas-ainda-vale-a-pena/'), 'other');
		assert.equal(resolvePageType('/404/'), 'other');
	});
});

describe('normalizePathname', () => {
	it('garante barra final', () => {
		assert.equal(normalizePathname('/melhores'), '/melhores/');
		assert.equal(normalizePathname('/'), '/');
	});
});

describe('pageSlugFromPathname', () => {
	it('remove barra final e preserva a home', () => {
		assert.equal(pageSlugFromPathname('/'), '/');
		assert.equal(pageSlugFromPathname('/fogao-atlas-e-bom/'), '/fogao-atlas-e-bom');
		assert.equal(pageSlugFromPathname('/melhores/melhor-fogao-4-bocas/'), '/melhores/melhor-fogao-4-bocas');
		assert.equal(pageSlugFromPathname('/melhores/melhor-fogao-4-bocas'), '/melhores/melhor-fogao-4-bocas');
	});
});

describe('resolveProductOfferUrl', () => {
	it('preserva short link quando não há trackingUrls', () => {
		assert.equal(
			resolveProductOfferUrl({ ml: 'https://meli.la/abc' }, 'ml', '/fogao-atlas-e-bom', 'hero'),
			'https://meli.la/abc',
		);
	});

	it('prioriza chave slug|position e cai para slug', () => {
		const product = {
			ml: 'https://meli.la/base',
			trackingUrls: {
				ml: {
					'/fogao-atlas-e-bom': 'https://meli.la/slug',
					'/fogao-atlas-e-bom|hero': 'https://meli.la/hero',
				},
			},
		};
		assert.equal(
			resolveProductOfferUrl(product, 'ml', '/fogao-atlas-e-bom', 'hero'),
			'https://meli.la/hero',
		);
		assert.equal(
			resolveProductOfferUrl(product, 'ml', '/fogao-atlas-e-bom', 'offer_block'),
			'https://meli.la/slug',
		);
	});
});

describe('isProductId', () => {
	it('aceita chaves do inventário', () => {
		assert.equal(isProductId('brastempBFS5NCR'), true);
		assert.equal(isProductId('electroluxFE5IG'), true);
		assert.equal(isProductId('electroluxKE5GR'), true);
		assert.equal(isProductId('brastempBDS75AE'), true);
		assert.equal(isProductId('itatiaiaEssencial5Bocas'), true);
		assert.equal(isProductId('electroluxKE4GR'), true);
		assert.equal(isProductId('fischerFitLine4Bocas'), true);
		assert.equal(isProductId('muellerMCG4BK'), true);
		assert.equal(isProductId('brastemp'), false);
		assert.equal(isProductId(null), false);
	});
});

describe('shouldEmitAffiliateClick', () => {
	it('recusa product_id fora do inventário', () => {
		assert.equal(
			shouldEmitAffiliateClick(null, 'brastemp', 'mercado_livre', 'price_check', 'hero', 1_000),
			null,
		);
		assert.equal(
			shouldEmitAffiliateClick(null, '', 'shopee', 'merchant_secondary', 'product_card', 1_000),
			null,
		);
	});

	it('aceita o primeiro clique de um SKU do inventário', () => {
		const next = shouldEmitAffiliateClick(
			null,
			'electroluxFE4DG',
			'shopee',
			'merchant_secondary',
			'hero',
			1_000,
		);
		assert.deepEqual(next, {
			key: 'electroluxFE4DG|shopee|merchant_secondary|hero',
			at: 1_000,
		});
	});

	it('ignora o mesmo botão dentro de 1s e libera depois', () => {
		const first = shouldEmitAffiliateClick(
			null,
			'electroluxFE4DG',
			'shopee',
			'merchant_secondary',
			'comparison_table',
			5_000,
		);
		assert.equal(
			shouldEmitAffiliateClick(
				first,
				'electroluxFE4DG',
				'shopee',
				'merchant_secondary',
				'comparison_table',
				5_999,
			),
			null,
		);
		assert.equal(
			shouldEmitAffiliateClick(
				first,
				'electroluxFE4DG',
				'shopee',
				'merchant_secondary',
				'comparison_table',
				6_000,
			)?.at,
			6_000,
		);
	});

	it('não bloqueia outra loja no mesmo produto', () => {
		const first = shouldEmitAffiliateClick(
			null,
			'electroluxFE5IG',
			'mercado_livre',
			'price_check',
			'hero',
			1_000,
		);
		const second = shouldEmitAffiliateClick(
			first,
			'electroluxFE5IG',
			'shopee',
			'merchant_secondary',
			'hero',
			1_100,
		);
		assert.equal(second?.at, 1_100);
	});
});

describe('affiliateLinkAttrs', () => {
	it('emite contrato data-* P0 sem page_type', () => {
		assert.deepEqual(mlAffiliateAttrs('electroluxFE5IG', 'hero'), {
			'data-product-id': 'electroluxFE5IG',
			'data-merchant': 'mercado_livre',
			'data-cta-type': 'price_check',
			'data-cta-position': 'hero',
		});
		assert.deepEqual(shopeeAffiliateAttrs('brastempBFS5NCR', 'product_card'), {
			'data-product-id': 'brastempBFS5NCR',
			'data-merchant': 'shopee',
			'data-cta-type': 'merchant_secondary',
			'data-cta-position': 'product_card',
		});
		const attrs = affiliateLinkAttrs({
			productId: 'consulCFS5NAR',
			merchant: 'mercado_livre',
			ctaType: 'price_check',
			ctaPosition: 'comparison_table',
		});
		assert.equal(Object.keys(attrs).includes('data-page-type'), false);
	});
});
