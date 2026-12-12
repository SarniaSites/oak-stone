/** Oak&Stone — colours sampled from the logo file (_fb-pack/images/profile.jpg) */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // ink / brand dark: the OAK&STONE lettering (#0d1d02), lifted a touch for screen
        ink: { DEFAULT: '#16240e', soft: '#3d4434' },
        // forest: the logo's outer ring and leaf shadow (#061d03 to #1c3410)
        forest: { DEFAULT: '#1c3410', deep: '#122308' },
        // action: the green ampersand (#3b6003). Buttons and links only (7.5:1 with white text)
        action: { DEFAULT: '#3b6003', hover: '#2f4d02' },
        // sprout: the ampersand green as it reads on dark grounds (links and numerals on granite/forest)
        sprout: '#b3cd78',
        // limestone: the lightest part of the logo's stone background (#f2e6db) — page surface
        limestone: { DEFAULT: '#f1eadf', light: '#f8f4ed' },
        // mortar: the logo's stone background (#d5c7b9 / #c9bcab) — the statement and reviews bands
        mortar: { DEFAULT: '#dfd4c5', line: '#b1a595' },
        // granite: the olive-grey of the logo's stone course (#585747), darkened for the services band
        granite: { DEFAULT: '#3c3b31', deep: '#2c2b23' },
      },
      fontFamily: {
        display: ['Alegreya', 'Georgia', 'serif'],
        sans: ['"Alegreya Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1232px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
