const assert = require('node:assert/strict');
const { test } = require('node:test');
const {
	getModifyEntityCommentsScriptDtos,
} = require('../forward_engineering/alterScript/alterScriptHelpers/entityHelpers/commentsHelper');
const {
	getModifiedCommentOnColumnScriptDtos,
} = require('../forward_engineering/alterScript/alterScriptHelpers/columnHelpers/commentsHelper');

/**
 * @param {{ code?: string; collectionName: string; oldCollectionName?: string }} params Names of the table.
 * @returns {import('../forward_engineering/types/alterScript').AlterCollection} Collection delta.
 */
const getCollection = ({ code, collectionName, oldCollectionName = collectionName }) => ({
	properties: {
		COL_A: { description: 'Column description', isActivated: true },
	},
	role: {
		code,
		collectionName,
		properties: {},
		compMod: {
			collectionName: { old: oldCollectionName, new: collectionName },
			description: { old: '', new: 'Table description' },
		},
	},
});

/**
 * @param {import('../forward_engineering/types/alterScript').AlterScriptDto[]} scriptDtos Alter script DTOs.
 * @returns {string[]} Statements.
 */
const getScripts = scriptDtos =>
	scriptDtos.filter(Boolean).flatMap(scriptDto => scriptDto.scripts.map(({ script }) => script.trim()));

void test('comments use the technical name of the table', () => {
	const collection = getCollection({ code: 'SAMP_TBL', collectionName: 'Sample Table' });

	assert.deepEqual(getScripts(getModifyEntityCommentsScriptDtos(collection)), [
		`COMMENT ON TABLE "SAMP_TBL" IS 'Table description';`,
	]);
	assert.deepEqual(getScripts(getModifiedCommentOnColumnScriptDtos(collection)), [
		`COMMENT ON COLUMN "SAMP_TBL"."COL_A" IS 'Column description';`,
	]);
});

void test('comments use the new business name of a renamed table without a technical name', () => {
	const collection = getCollection({ collectionName: 'NEW_TBL', oldCollectionName: 'OLD_TBL' });

	assert.deepEqual(getScripts(getModifyEntityCommentsScriptDtos(collection)), [
		`COMMENT ON TABLE "NEW_TBL" IS 'Table description';`,
	]);
});
