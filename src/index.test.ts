import YouTubeVideoId from './index';

describe('YouTubeVideoId', function () {
  describe('error', () => {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    it.each([undefined, null, {}, [], 0, 1, true, false, () => {}, new Date()])(
      'throws if the first argument is %s',
      (value) => {
        expect(() => {
          YouTubeVideoId(value as string);
        }).toThrow(new TypeError('First argument must be a string'));
      },
    );
  });

  describe('long url', () => {
    it.each([
      ['https://www.youtube.com/watch?v=X3pTXG9a1oQ', 'X3pTXG9a1oQ'],
      ['http://www.youtube.com/watch?v=F2uovvU-dLA', 'F2uovvU-dLA'],
      [
        'https://www.youtube.com/watch?v=k66bOHX8MnY&feature=youtu.be',
        'k66bOHX8MnY',
      ],
      [
        'https://www.youtube.com/watch?feature=youtu.be&v=X3pTXG9a1oQ',
        'X3pTXG9a1oQ',
      ],
      ['https://www.youtube.com/watch?list=PL123&v=X3pTXG9a1oQ', 'X3pTXG9a1oQ'],
      [
        'https://www.youtube.com/watch?app=desktop&v=X3pTXG9a1oQ&list=PL123',
        'X3pTXG9a1oQ',
      ],
    ])('receives %s and returns %s', (input, output) => {
      expect(YouTubeVideoId(input)).toBe(output);
    });
  });

  describe('short url', () => {
    it.each([
      ['https://youtu.be/Yqnk_kjVPH4', 'Yqnk_kjVPH4'],
      ['http://youtu.be/Uf1Vk3RnXsk', 'Uf1Vk3RnXsk'],
      ['https://youtu.be/JdxSm9-NllI?t=1s', 'JdxSm9-NllI'],
    ])('receives %s and returns %s', (input, output) => {
      expect(YouTubeVideoId(input)).toBe(output);
    });
  });

  describe('string', () => {
    it.each([
      '',
      'qwgNv27366Q',
      'https://www.youtube.com/watch?v=X3pTXG9a1oQEXTRA',
      'https://youtu.be/X3pTXG9a1oQEXTRA',
    ])('returns %s', function (value) {
      expect(YouTubeVideoId(value)).toBe(value);
    });
  });

  describe('performance', () => {
    it('scales linearly with input size', () => {
      const unit = 'youtube.com/watch?a=1&';
      const runs = 5;

      for (let index = 0; index < 100; index++) {
        YouTubeVideoId(`${unit}v=X3pTXG9a1oQ`);
        YouTubeVideoId(unit.repeat(10));
      }

      const measure = (input: string): number => {
        let best = Infinity;
        for (let run = 0; run < runs; run++) {
          const start = performance.now();
          YouTubeVideoId(input);
          const duration = performance.now() - start;
          if (duration < best) {
            best = duration;
          }
        }
        return best;
      };

      const smallDuration = measure(unit.repeat(2_000));
      const largeDuration = measure(unit.repeat(8_000));

      expect(smallDuration).toBeGreaterThan(0);
      expect(largeDuration / smallDuration).toBeLessThan(10);
    });
  });
});
