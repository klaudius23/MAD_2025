import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Linking,
} from 'react-native';

const App = () => {
  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBackground}>
        <Image
          style={styles.profileImage}
          source={require('./assets/wangli.jpg')}
        />
        <Text style={styles.name}>Jamanguh klaudius lisias</Text>
        <Text style={styles.major}>Mahasiswa Informatika</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🎓 Biodata Diri</Text>
        <View style={styles.row}>
          <Text style={styles.icon}>🆔</Text>
          <Text style={styles.infoText}>NIM: 105022210072</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>📅</Text>
          <Text style={styles.infoText}>
            Tempat, Tanggal Lahir: Barong Tongkok, 23 February 2003
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>🚻</Text>
          <Text style={styles.infoText}>Jenis Kelamin: Laki-laki</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>🎂</Text>
          <Text style={styles.infoText}>Umur: 22 Tahun</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>🏠</Text>
          <Text style={styles.infoText}>Asal: Kutai barat, kaltim</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>💼</Text>
          <Text style={styles.infoText}>Status: Mahasiswa</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>🐟</Text>
          <Text style={styles.infoText}>Hobi: mancing</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📞 Kontak</Text>
        <View style={styles.row}>
          <Text style={styles.icon}>📧</Text>
          <Text style={styles.infoText}>klaudiuslisias9@gmail.com</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>📱</Text>
          <Text style={styles.infoText}>+6282197937988</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.icon}>📍</Text>
          <Text style={styles.infoText}>kutai barat, kaltim</Text>
        </View>
        <Text
          style={styles.link}
          onPress={() =>
            Linking.openURL(
              'https://www.instagram.com/wangli_kl?igsh=YWZtdTRyM3FoeWMz',
            )
          }>
          🔗 Instagram: @wangli_kl
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🏫 Pendidikan</Text>
        <Text style={styles.infoText}>Universitas Klabat</Text>
        <Text style={styles.infoText}>Fakultas Ilmu Komputer</Text>
        <Text style={styles.infoText}>
          Program Studi Informatika (2020 - sekarang)
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🗒 Tentang Saya</Text>
        <Text style={styles.infoText}>
          Saya jamanguh klaudius, mahasiswa semester 7 Informatika di
          Universitas Klabat. Saya suka belajar hal baru, terutama di bidang
          teknologi dan pengembangan aplikasi. Saya juga aktif dalam kegiatan
          olahraga dan organisasi kampus.
        </Text>
      </View>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#eaf6f6',
  },
  headerBackground: {
    backgroundColor: '#1a73e8',
    alignItems: 'center',
    paddingBottom: 30,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 10,
    elevation: 5,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 10,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  major: {
    fontSize: 16,
    color: '#e3e3e3',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 18,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
  },
  icon: {
    fontSize: 18,
    marginRight: 8,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    flexShrink: 1,
  },
  link: {
    color: '#1a73e8',
    textDecorationLine: 'underline',
    marginTop: 8,
    fontSize: 16,
  },
});
