/** Oak&Stone — colours sampled from the logo (_fb-pack/images/profile.jpg) */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // brand: the logo's ring and oak leaf (#0c2400 to #123600), lifted slightly so it reads on screen
        forest: { DEFAULT: '#15300d', deep: '#0f2409', soft: '#1e3d14' },
        // action: the green ampersand in "OAK&STONE" (#3c6000), brightened for white button text (4.9:1)
        action: { DEFAULT: '#4a7a06', deep: '#3f6a05', hover: '#3c6304' },
        // accent: the ampersand green as it reads on the dark forest ground
        sprout: '#b9d27a',
        // ink: the logo lettering (#0c1e00), tinted towards the brand green
        ink: { DEFAULT: '#131b0c', soft: '#3a3f2f' },
        // stone: the stone course and the sandstone background behind the logo (#e4d8cc, #302a1e)
        stone: { DEFAULT: '#e6dccf', line: '#cfc2b1', mid: '#8b8172', ink: '#5d5446' },
        // surface: warm off-white from the lightest part of the logo background (#f2e6db)
        paper: { DEFAULT: '#f5efe6', light: '#fbf8f3' },
      },
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
        sans: ['"Work Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1220px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
