import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#fff',
  card: '#DBE2EF',
  text: '#000',
  link: '#3F72AF',
};

const FONT = 'Strait';

export default StyleSheet.create({
  // mantendo header no topo
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    paddingTop: 24,
  },

  body: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 96, 
  },

  card: {
    width: '72%',
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: COLORS.card,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 20,
    lineHeight: 28,
    color: COLORS.text,
    fontFamily: FONT,
    textAlign: 'center',
  },

  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 15,
    color: COLORS.text,
    fontFamily: FONT,
  },
  loginLink: {
    marginLeft: 6,
    paddingVertical: 8,
  },
  loginLinkText: {
    fontSize: 15,
    color: COLORS.link,
    fontFamily: FONT,
  },
});