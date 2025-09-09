import { StyleSheet, View, Pressable, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

type Props = {
  label: string;
  theme?: 'primary';
  onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
  const isPrimary = theme === 'primary';

  return (
    <View
      style={[
        styles.buttonContainer,
        isPrimary && styles.primaryContainer,
      ]}
    >
      <Pressable
        style={[
          styles.button,
          isPrimary && styles.primaryButton,
        ]}
        onPress={onPress}
      >
        {isPrimary && (
          <FontAwesome
            name="picture-o"
            size={18}
            color="#25292e"
            style={styles.buttonIcon}
          />
        )}
        <Text
          style={[
            styles.buttonLabel,
            isPrimary ? styles.primaryLabel : styles.defaultLabel,
          ]}
        >
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
  primaryContainer: {
    borderWidth: 4,
    borderColor: '#ffd33d',
    borderRadius: 18,
  },
  button: {
    borderRadius: 10,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#db1212ff', // Default background
  },
  primaryButton: {
    backgroundColor: '#ffd33d',
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonLabel: {
    fontSize: 16,
  },
  primaryLabel: {
    color: '#25292e',
  },
  defaultLabel: {
    color: '#fff',
  },
});
