import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#fff',
  cardText: '#000',
  text: '#000',
  link: '#3F72AF',
  card: '#DBE2EF',
};

const FONT = 'Strait';

export default StyleSheet.create({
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
    fontSize: 22,
    lineHeight: 30,
    color: COLORS.cardText,
    fontFamily: FONT,
    textAlign: 'center',
  },

  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupText: {
    fontSize: 15,
    color: COLORS.text,
    fontFamily: FONT,
  },
  signupLink: {
    marginLeft: 6,
    paddingVertical: 8,
  },
  signupLinkText: {
    fontSize: 15,
    color: COLORS.link,
    fontFamily: FONT,
  },
});