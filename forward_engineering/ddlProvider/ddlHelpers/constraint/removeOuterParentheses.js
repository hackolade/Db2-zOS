/**
 * Find the parenthesis that closes the one a text starts with. What quotes hold is skipped.
 *
 * @param {string} text Text.
 * @returns {number} Index of the closing parenthesis, or -1 when the text starts with none or never closes it.
 */
const getClosingParenthesisIndex = text => {
	if (!text.startsWith('(')) {
		return -1;
	}

	let depth = 0;
	let quote = '';

	for (let index = 0; index < text.length; index += 1) {
		const character = text.charAt(index);

		if (quote) {
			// A doubled quote closes the quoted text and opens it again, which reads the same
			quote = character === quote ? '' : quote;
		} else if (character === "'" || character === '"') {
			quote = character;
		} else if (character === '(') {
			depth += 1;
		} else if (character === ')') {
			depth -= 1;

			if (depth === 0) {
				return index;
			}
		}
	}

	return -1;
};

/**
 * Remove the parentheses around a search condition, only when they wrap the whole of it: "(A > 0)" gives "A > 0",
 * whereas "(A > 0) AND (B > 0)" is kept as it is, since its first parenthesis is closed before its end.
 *
 * @param {string} condition Search condition.
 * @returns {string} Search condition without the parentheses around it.
 */
const removeOuterParentheses = condition => {
	const trimmedCondition = condition.trim();

	return getClosingParenthesisIndex(trimmedCondition) === trimmedCondition.length - 1
		? trimmedCondition.slice(1, -1)
		: trimmedCondition;
};

module.exports = {
	removeOuterParentheses,
};
