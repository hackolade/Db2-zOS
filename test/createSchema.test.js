const assert = require('node:assert/strict');
const { test } = require('node:test');
const createDdlProvider = require('../forward_engineering/ddlProvider/ddlProvider');

const ddlProvider = createDdlProvider(null, null, null);

void test('createSchema marks the schema with a comment and does not change the current schema', () => {
	const script = ddlProvider.createSchema({ schemaName: 'SEQSAMP', isActivated: true });

	assert.equal(script, '-- Schema "SEQSAMP"\n');
});
