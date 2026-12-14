/** @import {MegaTargetProvider} from './types/megaProvider' */

const { decorateAttribute } = require('./mega/decorateAttribute');
const { decorateCheckConstraint } = require('./mega/decorateCheckConstraint');
const { decorateIndexes } = require('./mega/decorateIndexes');
const { decorateRelationship } = require('./mega/decorateRelationship');

/** @type {MegaTargetProvider} */
module.exports = {
	apiVersion: 1,
	layer: 'physical',
	dbmsNamePatterns: ['^DB2 OS', '^DB2 for z/OS'],
	decorateAttribute,
	decorateIndexes,
	decorateRelationship,
	decorateCheckConstraint,
};
