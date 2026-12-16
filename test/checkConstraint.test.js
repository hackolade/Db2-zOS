const assert = require('node:assert/strict');
const { test } = require('node:test');
const createDdlProvider = require('../forward_engineering/ddlProvider/ddlProvider');

const ddlProvider = createDdlProvider(null, null, null);

/**
 * @param {string} expression - Search condition of the check constraint.
 * @returns {string} - Check constraint fragment.
 */
const createCheckConstraint = expression => ddlProvider.createCheckConstraint({ expression });

void test('removes the parentheses around the condition of a check constraint, which are optional', () => {
	assert.equal(createCheckConstraint('(A > 0)'), 'CHECK (A > 0)');
	assert.equal(createCheckConstraint('  ((A > 0) AND (B > 0))  '), 'CHECK ((A > 0) AND (B > 0))');
});

void test('keeps the parentheses of a condition that only starts and ends with one', () => {
	assert.equal(createCheckConstraint('(A > 0) AND (B > 0)'), 'CHECK ((A > 0) AND (B > 0))');
	assert.equal(createCheckConstraint("(A = ')') OR (B = '(')"), "CHECK ((A = ')') OR (B = '('))");
	assert.equal(createCheckConstraint("(A = 'It''s (') OR (\"B)\" = 1)"), "CHECK ((A = 'It''s (') OR (\"B)\" = 1))");
});

void test('keeps a condition without parentheses around it, with its name and whether it is enforced', () => {
	assert.equal(createCheckConstraint("A IN ('0', '1')"), "CHECK (A IN ('0', '1'))");
	assert.equal(
		ddlProvider.createCheckConstraint({
			name: 'IS_ACTIVE',
			expression: '(A > 0) AND (B > 0)',
			enforced: 'NOT ENFORCED',
		}),
		'CONSTRAINT "IS_ACTIVE" CHECK ((A > 0) AND (B > 0)) NOT ENFORCED',
	);
});
