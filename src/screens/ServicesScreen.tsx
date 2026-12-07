import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { RootStackParamList } from '../navigation/types';
import { Service } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type ListMode = 'list' | 'sections';

interface ServiceSection {
  title: string;
  data: Service[];
}

export default function ServicesScreen() {
  const navigation = useNavigation<Nav>();
  const [searchQuery, setSearchQuery] = useState('');
  const [listMode, setListMode] = useState<ListMode>('list');
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr');

  const filteredServices = useMemo(
    () =>
      MOCK_SERVICES.filter((service) =>
        `${service.name} ${service.category} ${service.description}`
          .toLocaleLowerCase('tr')
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const sections = useMemo(() => {
    const categories = Array.from(new Set(filteredServices.map((service) => service.category)));
    return categories.map((category) => ({
      title: category,
      data: filteredServices.filter((service) => service.category === category),
    }));
  }, [filteredServices]);

  const header = (
    <View>
      <Text style={styles.title}>HİZMETLER</Text>
      <TextInput
        style={styles.searchInput}
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Hizmet ara..."
        placeholderTextColor={COLORS.textLight}
        returnKeyType="search"
        autoCapitalize="none"
        accessibilityLabel="Hizmet arama"
      />
      <View style={styles.modeSelector} accessibilityRole="tablist">
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: listMode === 'list' }}
          onPress={() => setListMode('list')}
          style={[styles.modeButton, listMode === 'list' && styles.modeButtonSelected]}
        >
          <Text style={[styles.modeText, listMode === 'list' && styles.modeTextSelected]}>
            Liste
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: listMode === 'sections' }}
          onPress={() => setListMode('sections')}
          style={[styles.modeButton, listMode === 'sections' && styles.modeButtonSelected]}
        >
          <Text style={[styles.modeText, listMode === 'sections' && styles.modeTextSelected]}>
            Kategoriler
          </Text>
        </Pressable>
      </View>
    </View>
  );

  const emptyList = (
    <Text style={styles.emptyText}>Bu arama ile eşleşen hizmet bulunamadı.</Text>
  );

  const openService = (service: Service) =>
    navigation.navigate('ServiceDetail', { serviceId: service.id });

  return (
    <View style={styles.container}>
      {listMode === 'list' ? (
        <FlatList
          data={filteredServices}
          keyExtractor={(service) => service.id}
          renderItem={({ item, index }) => (
            <ServiceCard service={item} index={index} onPress={() => openService(item)} />
          )}
          ListHeaderComponent={header}
          ListEmptyComponent={emptyList}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        />
      ) : (
        <SectionList<Service, ServiceSection>
          sections={sections}
          keyExtractor={(service) => service.id}
          renderItem={({ item }) => (
            <ServiceCard
              service={item}
              index={MOCK_SERVICES.findIndex((service) => service.id === item.id)}
              onPress={() => openService(item)}
            />
          )}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionTitle}>{section.title.toLocaleUpperCase('tr')}</Text>
          )}
          ListHeaderComponent={header}
          ListEmptyComponent={emptyList}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          stickySectionHeadersEnabled={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flexGrow: 1, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  title: {
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  searchInput: {
    height: 48,
    paddingHorizontal: SPACING.md,
    color: COLORS.text,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    fontSize: FONT_SIZES.body,
  },
  modeSelector: {
    flexDirection: 'row',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  modeButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  modeButtonSelected: { borderBottomColor: COLORS.accent },
  modeText: { color: COLORS.textLight, fontSize: FONT_SIZES.body, fontWeight: '600' },
  modeTextSelected: { color: COLORS.accent },
  sectionTitle: {
    marginTop: SPACING.lg,
    paddingBottom: SPACING.xs,
    color: COLORS.accent,
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    letterSpacing: 2,
  },
  emptyText: {
    paddingVertical: SPACING.lg,
    color: COLORS.textLight,
    fontSize: FONT_SIZES.body,
  },
});
