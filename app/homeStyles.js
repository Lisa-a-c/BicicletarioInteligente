import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#fff',
  card: '#DBE2EF',
  cardText: '#000',
  text: '#000',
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
    paddingBottom: 48,
  },

  card: {
    width: '72%',
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: COLORS.card,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  cardText: {
    fontSize: 22,
    lineHeight: 30,
    color: COLORS.cardText,
    fontFamily: FONT,
    textAlign: 'center',
  },

  // Seletor de vaga
  selector: {
    width: '72%',
    marginBottom: 12,
  },
  selectorLabel: {
    fontSize: 18,
    color: COLORS.text,
    marginBottom: 12,
  },
});