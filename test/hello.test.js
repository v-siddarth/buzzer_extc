const assert = require('assert');

describe('Hello Test Suite', () => {
    it('should return true for 1 + 1 equals 2', () => {
        assert.strictEqual(1 + 1, 2);
    });

    it('should return false for 1 + 1 equals 3', () => {
        assert.strictEqual(1 + 1, 3);
    });
});