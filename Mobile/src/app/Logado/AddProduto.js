import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Alert
} from 'react-native';
import { router } from 'expo-router';
import { TextInput, PaperProvider } from 'react-native-paper';
import { useState } from 'react';
import api from '../../service/api';

export default function AddFornecedor() {
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [ie, setIe] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    const fornecedor = {
      nome: nome.trim(),
      endereco: endereco.trim(),
      cnpj: cnpj.trim(),
      ie: ie.trim(),
      telefone: telefone.trim(),
      email: email.trim()
    };

    const camposVazios = Object.entries(fornecedor)
      .filter(([, valor]) => !valor)
      .map(([campo]) => campo);

    if (camposVazios.length > 0) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    try {
      setSalvando(true);
      await api.post('/fornecedores', fornecedor);

      Alert.alert('Sucesso', 'Fornecedor cadastrado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.replace('/Logado/Produtos')
        }
      ]);
    } catch (error) {
      console.error('Erro ao cadastrar fornecedor:', error.response?.data || error.message);
      Alert.alert(
        'Erro',
        error.response?.data?.msg || 'Não foi possível cadastrar o fornecedor.'
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <PaperProvider>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Cadastrar Fornecedor</Text>

        <TextInput
          style={styles.input}
          label="Nome"
          mode="outlined"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={styles.input}
          label="Endereço"
          mode="outlined"
          value={endereco}
          onChangeText={setEndereco}
        />

        <TextInput
          style={styles.input}
          label="CNPJ"
          mode="outlined"
          value={cnpj}
          onChangeText={setCnpj}
        />

        <TextInput
          style={styles.input}
          label="Inscrição Estadual (IE)"
          mode="outlined"
          value={ie}
          onChangeText={setIe}
        />

        <TextInput
          style={styles.input}
          label="Telefone"
          mode="outlined"
          keyboardType="phone-pad"
          value={telefone}
          onChangeText={setTelefone}
        />

        <TextInput
          style={styles.input}
          label="E-mail"
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          style={[styles.button, salvando && styles.buttonDisabled]}
          onPress={salvar}
          disabled={salvando}
        >
          <Text style={styles.buttonText}>
            {salvando ? 'Salvando...' : 'Salvar Fornecedor'}
          </Text>
        </TouchableOpacity>

        <StatusBar style="auto" />
      </ScrollView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 15
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  input: {
    width: '90%',
    marginBottom: 12
  },
  button: {
    backgroundColor: '#5427F5',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 25
  },
  buttonDisabled: {
    opacity: 0.6
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
