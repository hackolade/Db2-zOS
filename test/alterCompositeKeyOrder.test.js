const assert = require('node:assert/strict');
const { test } = require('node:test');
const {
	getModifyPkConstraintsScriptDtos,
} = require('../forward_engineering/alterScript/alterScriptHelpers/entityHelpers/primaryKeyHelper');
const {
	getModifyUkConstraintsScriptDtos,
} = require('../forward_engineering/alterScript/alterScriptHelpers/entityHelpers/uniqueKeyHelper');

/**
 * @param {{ compModProperty: 'primaryKey' | 'uniqueKey'; compositeKeyProperty: string; keyIds: string[] }} params Key
 *   kind and the column ids of the new composite key, in key order.
 * @returns {import('../forward_engineering/types/alterScript').AlterCollection} Collection delta.
 */
const getCollection = ({ compModProperty, compositeKeyProperty, keyIds }) => ({
	role: {
		code: 'T',
		properties: {
			a: { GUID: 'id-a', type: 'integer' },
			b: { GUID: 'id-b', type: 'integer' },
		},
		compMod: {
			[compModProperty]: {
				old: [],
				new: [{ [compositeKeyProperty]: keyIds.map(keyId => ({ keyId })) }],
			},
		},
	},
});

/**
 * @param {import('../forward_engineering/types/alterScript').AlterScriptDto[]} scriptDtos Alter script DTOs.
 * @returns {string[]} Statements.
 */
const getScripts = scriptDtos => scriptDtos.flatMap(scriptDto => scriptDto.scripts.map(({ script }) => script));

void test('lists the columns of a composite primary key in key order', () => {
	const collection = getCollection({
		compModProperty: 'primaryKey',
		compositeKeyProperty: 'compositePrimaryKey',
		keyIds: ['id-b', 'id-a'],
	});

	assert.deepEqual(getScripts(getModifyPkConstraintsScriptDtos(collection)), [
		'ALTER TABLE "T" ADD CONSTRAINT "T_pk" PRIMARY KEY ("b", "a");',
	]);
});

void test('lists the columns of a composite unique key in key order', () => {
	const collection = getCollection({
		compModProperty: 'uniqueKey',
		compositeKeyProperty: 'compositeUniqueKey',
		keyIds: ['id-b', 'id-a'],
	});

	assert.deepEqual(getScripts(getModifyUkConstraintsScriptDtos(collection)), [
		'ALTER TABLE "T" ADD CONSTRAINT "T_uk" UNIQUE ("b", "a");',
	]);
});

void test('leaves out a composite key column that no longer exists in the table', () => {
	const collection = getCollection({
		compModProperty: 'primaryKey',
		compositeKeyProperty: 'compositePrimaryKey',
		keyIds: ['id-b', 'id-removed', 'id-a'],
	});

	assert.deepEqual(getScripts(getModifyPkConstraintsScriptDtos(collection)), [
		'ALTER TABLE "T" ADD CONSTRAINT "T_pk" PRIMARY KEY ("b", "a");',
	]);
});
