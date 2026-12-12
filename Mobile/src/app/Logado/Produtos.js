import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faPlus,
  faPencil,
  faMinus,
  faRotate
} from '@fortawesome/free-solid-svg-icons';
import api from '../../service/api';

export default function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregarFornecedores = useCallback(async () => {
    try {
      setCarregando(true);
      const response = await api.get('/fornecedores');
      setFornecedores(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível carregar os fornecedores. Verifique a conexão com o servidor.'
      );
      console.error('Erro ao listar fornecedores:', error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarFornecedores();
    }, [carregarFornecedores])
  );

  async function deletarFornecedor(id) {
    try {
      await api.delete(`/fornecedores/${id}`);
      Alert.alert('Sucesso', 'Fornecedor excluído com sucesso!');
      carregarFornecedores();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o fornecedor.');
      console.error('Erro ao excluir:', error.message);
    }
  }

  function confirmarExclusao(fornecedor) {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente excluir ${fornecedor.nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deletarFornecedor(fornecedor.id)
        }
      ]
    );
  }

  function renderFornecedor({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.info}>CNPJ: {item.cnpj}</Text>
        <Text style={styles.info}>Telefone: {item.telefone}</Text>
        <Text style={styles.info}>E-mail: {item.email}</Text>

        <View style={styles.acoes}>
          <TouchableOpacity
            style={styles.botaoEditar}
            onPress={() => router.push({
              pathname: '/Logado/produto/[id]',
              params: { id: String(item.id) }
            })}
          >
            <FontAwesomeIcon icon={faPencil} color="white" />
            <Text style={styles.textoBotao}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={() => confirmarExclusao(item)}
          >
            <FontAwesomeIcon icon={faMinus} color="white" />
            <Text style={styles.textoBotao}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Fornecedores</Text>

        <View style={styles.botoesTopo}>
          <TouchableOpacity
            style={styles.botaoAtualizar}
            onPress={carregarFornecedores}
          >
            <FontAwesomeIcon icon={faRotate} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoAdicionar}
            onPress={() => router.push('/Logado/AddProduto')}
          >
            <FontAwesomeIcon icon={faPlus} color="white" />
            <Text style={styles.textoBotao}> Adicionar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#5427F5" />
      ) : (
        <FlatList
          data={fornecedores}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderFornecedor}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Nenhum fornecedor cadastrado.
            </Text>
          }
        />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15
  },
  cabecalho: {
    marginBottom: 15
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333'
  },
  botoesTopo: {
    flexDirection: 'row',
    gap: 10
  },
  botaoAdicionar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5427F5',
    padding: 12,
    borderRadius: 5
  },
  botaoAtualizar: {
    backgroundColor: '#1976D2',
    padding: 12,
    borderRadius: 5
  },
  lista: {
    paddingBottom: 20
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333'
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4
  },
  acoes: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10
  },
  botaoEditar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1976D2',
    padding: 10,
    borderRadius: 5,
    gap: 6
  },
  botaoExcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D32F2F',
    padding: 10,
    borderRadius: 5,
    gap: 6
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },
  vazio: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777'
  }
});
