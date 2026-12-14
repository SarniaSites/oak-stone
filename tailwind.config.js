/** Oak&Stone — every colour sampled from the logo (_fb-pack/images/profile.jpg).
 *  The Facebook banner is a generated illustration, so nothing is taken from it. */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // ink: the OAK&STONE lettering (#0d1a04), lifted a touch for screen text
        ink: { DEFAULT: '#15210c', soft: '#45473a' },
        // brand: the emblem's outer ring (#1c3410), used for the services band and footer
        forest: { DEFAULT: '#1c3410', deep: '#111f09' },
        // action: the green ampersand (#3b6003). Buttons and links only (7.4:1 with limestone text)
        action: { DEFAULT: '#3b6003', hover: '#2e4b02' },
        // action on dark grounds: the oak leaf's highlight green, so the same "tap me" hue reads on forest
        sprout: { DEFAULT: '#b5cf7a', hover: '#c7dc96' },
        // surface: the lightest stone in the logo background (#f2e6db), warmed
        limestone: { DEFAULT: '#f3ece2', light: '#f9f5ef' },
        // supporting: the logo's stone background (#d5c7b9) and its mortar lines (#b7a998)
        stone: { DEFAULT: '#ddd1c3', line: '#b7a998' },
        // accent: the olive-grey stone course in the emblem (#585747) — drawn lines and stone outlines
        olive: '#585747',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'Rockwell', 'Georgia', 'serif'],
        sans: ['"Work Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1232px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
