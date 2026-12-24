import { Currency, isCurrency, formatPrice, priceStringToCents } from './currency';


describe('currency', () => {
  describe('isCurrency', () => {
    it('should return true for supported currencies', () => {
      expect(isCurrency('EUR')).toBe(true);
      expect(isCurrency('GBP')).toBe(true);
      expect(isCurrency('TRY')).toBe(true);
    });

    it('should return false for unsupported currencies', () => {
      expect(isCurrency('USD')).toBe(false);
      expect(isCurrency('eur')).toBe(false);
      expect(isCurrency('')).toBe(false);
    });
  });

  describe('formatPrice', () => {
    it('should format cents into EUR currency string', () => {
      expect(formatPrice(1999, Currency.EUR)).toBe('€19.99');
    });

    it('should format cents into GBP currency string', () => {
      expect(formatPrice(1500, Currency.GBP)).toBe('£15.00');
    });

    it('should format cents into TRY currency string', () => {
      expect(formatPrice(25000, Currency.TRY)).toBe('TRY\u00a0250.00');
    });

    it('should format zero cents properly', () => {
      expect(formatPrice(0, Currency.EUR)).toBe('€0.00');
    });
  });

  describe('priceStringToCents', () => {
    it('should convert standard decimal price strings to cents', () => {
      expect(priceStringToCents('19.99')).toBe(1999);
    });

    it('should convert whole number strings to cents', () => {
      expect(priceStringToCents('25')).toBe(2500);
    });

    it('should handle single decimal digit', () => {
      expect(priceStringToCents('12.5')).toBe(1250);
    });

    it('should truncate extra decimal digits beyond two', () => {
      expect(priceStringToCents('10.999')).toBe(1099);
    });

    it('should return 0 for zero price', () => {
      expect(priceStringToCents('0')).toBe(0);
      expect(priceStringToCents('0.00')).toBe(0);
    });
  });

});