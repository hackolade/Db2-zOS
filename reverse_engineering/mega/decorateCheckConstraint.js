/**
 * @import {
 *   CheckConstraintProperties,
 *   DecorateCheckConstraintOptions
 * } from '../types/megaProvider'
 */

const ENFORCED_OPTION = /\b(NOT\s+)?ENFORCED\b/iu;

/**
 * @param {DecorateCheckConstraintOptions} options - Check constraint from the MEGA.
 * @returns {CheckConstraintProperties} - Check constraint properties.
 */
const decorateCheckConstraint = ({ megaCheck }) => {
	const enforced = megaCheck.options?.match(ENFORCED_OPTION);

	if (!enforced) {
		return {};
	}

	return { constrEnforced: enforced[1] ? 'NOT ENFORCED' : 'ENFORCED' };
};

module.exports = {
	decorateCheckConstraint,
};
