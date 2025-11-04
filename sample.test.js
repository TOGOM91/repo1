// Fonction simple à tester
function add(a, b) {
    return a + b;
  }
  
  function multiply(a, b) {
    return a * b;
  }
  
  // Tests unitaires
  describe('Tests mathématiques', () => {
    test('Addition de 2 + 3 devrait égaler 5', () => {
      expect(add(2, 3)).toBe(5);
    });
  
    test('Addition de -1 + 1 devrait égaler 0', () => {
      expect(add(-1, 1)).toBe(0);
    });
  
    test('Multiplication de 3 × 4 devrait égaler 12', () => {
      expect(multiply(3, 4)).toBe(12);
    });
  
    test('Multiplication par 0 devrait égaler 0', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });
  
  module.exports = { add, multiply };