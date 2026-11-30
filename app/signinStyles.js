import { StyleSheet } from 'react-native';

const COLORS = {
  background: '#fff',
  card: '#DBE2EF',
  cardText: '#000',
  text: '#000',
  link: '#3F72AF',
};

const FONT = 'Strait';

export default StyleSheet.create({
  // Tela: header no topo
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    paddingTop: 24,
  },

  // Só cuida do teclado. Não coloque padding aqui, o iOS sobrescreve.
  keyboard: {
    flex: 1,
    width: '100%',
  },

  // Conteúdo: centralizado quando cabe, rola quando não cabe
  body: {
    flexGrow: 1,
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
    marginBottom: 12,
  },
  cardText: {
    fontSize: 22,
    lineHeight: 30,
    color: COLORS.cardText,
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