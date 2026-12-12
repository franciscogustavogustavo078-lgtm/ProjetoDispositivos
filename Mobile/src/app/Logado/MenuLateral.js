import { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { router } from 'expo-router';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBars,
  faHome,
  faUsers,
  faPlus,
  faUser,
  faSignOutAlt,
  faTimes
} from '@fortawesome/free-solid-svg-icons';

export default function MenuLateral() {
  const [visivel, setVisivel] = useState(false);

  const navegar = (rota) => {
    setVisivel(false);
    router.replace(rota);
  };

  const opcoes = [
    { titulo: 'Início', icone: faHome, rota: '/Logado/Home' },
    { titulo: 'Fornecedores', icone: faUsers, rota: '/Logado/Produtos' },
    { titulo: 'Cadastrar fornecedor', icone: faPlus, rota: '/Logado/AddProduto' },
    { titulo: 'Perfil', icone: faUser, rota: '/Logado/Profile' }
  ];

  return (
    <>
      <TouchableOpacity
        style={styles.botaoMenu}
        onPress={() => setVisivel(true)}
        accessibilityLabel="Abrir menu"
      >
        <FontAwesomeIcon icon={faBars} color="#fff" size={22} />
      </TouchableOpacity>

      <Modal
        visible={visivel}
        transparent
        animationType="fade"
        onRequestClose={() => setVisivel(false)}
      >
        <View style={styles.fundo}>
          <TouchableOpacity
            style={styles.areaFechar}
            activeOpacity={1}
            onPress={() => setVisivel(false)}
          />

          <View style={styles.painel}>
            <View style={styles.cabecalho}>
              <Text style={styles.titulo}>Menu</Text>

              <TouchableOpacity onPress={() => setVisivel(false)}>
                <FontAwesomeIcon icon={faTimes} color="#fff" size={22} />
              </TouchableOpacity>
            </View>

            {opcoes.map((opcao) => (
              <TouchableOpacity
                key={opcao.rota}
                style={styles.item}
                onPress={() => navegar(opcao.rota)}
              >
                <FontAwesomeIcon
                  icon={opcao.icone}
                  color="#5427F5"
                  size={19}
                />
                <Text style={styles.textoItem}>{opcao.titulo}</Text>
              </TouchableOpacity>
            ))}

            <View style={styles.divisor} />

            <TouchableOpacity
              style={styles.item}
              onPress={() => navegar('/')}
            >
              <FontAwesomeIcon
                icon={faSignOutAlt}
                color="#D32F2F"
                size={19}
              />
              <Text style={styles.textoSair}>Sair</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  botaoMenu: {
    padding: 8,
    marginRight: 12
  },
  fundo: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.35)'
  },
  areaFechar: {
    ...StyleSheet.absoluteFillObject
  },
  painel: {
    width: 285,
    maxWidth: '82%',
    height: '100%',
    backgroundColor: '#fff',
    elevation: 8
  },
  cabecalho: {
    height: 115,
    backgroundColor: '#5427F5',
    paddingHorizontal: 22,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  titulo: {
    color: '#fff',
    fontSize: 21,
    fontWeight: 'bold'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    paddingHorizontal: 22
  },
  textoItem: {
    marginLeft: 16,
    color: '#333',
    fontSize: 15
  },
  divisor: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 20,
    marginVertical: 8
  },
  textoSair: {
    marginLeft: 16,
    color: '#D32F2F',
    fontSize: 15,
    fontWeight: 'bold'
  }
});
